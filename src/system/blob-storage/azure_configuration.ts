import { config } from "../configs/config.ts";
import {
  BlobServiceClient,
  ContainerClient,
  BlobSASPermissions,
  generateBlobSASQueryParameters,
  StorageSharedKeyCredential,
  BlockBlobClient,
} from "@azure/storage-blob";
import { Readable } from "stream";

export interface UploadResult {
  success: boolean;
  blobName?: string;
  url?: string;
  error?: string;
}

export interface SASUrlOptions {
  permissions?: string;
  expiresInMinutes?: number;
}

export class AzureBlobStorageConfiguration {
  private blobServiceClient: BlobServiceClient;
  private containerClient: ContainerClient;
  public readonly containerName: string = "default-container";
  private readonly connectionString: string;

  constructor(containerName?: string) {
    this.connectionString = config.azureConfig.connectionString as string;

    if (!this.connectionString) {
      throw new Error("Azure Storage connection string is required");
    }

    this.blobServiceClient = BlobServiceClient.fromConnectionString(
      this.connectionString
    );

    if (containerName) {
      this.containerName = containerName;
    }

    this.containerClient = this.blobServiceClient.getContainerClient(
      this.containerName
    );
  }

  async ensureContainer(): Promise<void> {
    try {
      await this.containerClient.createIfNotExists({
        access: "blob",
      });
    } catch (error) {
      console.error("Error ensuring container exists:", error);
      throw new Error("Failed to ensure container exists");
    }
  }

  async uploadFile(
    fileName: string,
    fileBuffer: Buffer,
    contentType?: string
  ): Promise<UploadResult> {
    try {
      await this.ensureContainer();

      const blobName = this.generateBlobName(fileName);
      const blockBlobClient = this.containerClient.getBlockBlobClient(blobName);

      const uploadOptions = {
        blobHTTPHeaders: contentType
          ? { blobContentType: contentType }
          : undefined,
      };

      await blockBlobClient.upload(
        fileBuffer,
        fileBuffer.length,
        uploadOptions
      );

      return {
        success: true,
        blobName,
        url: blockBlobClient.url,
      };
    } catch (error) {
      console.error("Error uploading file:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Upload failed",
      };
    }
  }

  async uploadStream(
    fileName: string,
    stream: Readable,
    contentType?: string
  ): Promise<UploadResult> {
    try {
      await this.ensureContainer();

      const blobName = this.generateBlobName(fileName);
      const blockBlobClient = this.containerClient.getBlockBlobClient(blobName);

      const uploadOptions = {
        blobHTTPHeaders: contentType
          ? { blobContentType: contentType }
          : undefined,
      };

      await blockBlobClient.uploadStream(
        stream,
        undefined,
        undefined,
        uploadOptions
      );

      return {
        success: true,
        blobName,
        url: blockBlobClient.url,
      };
    } catch (error) {
      console.error("Error uploading stream:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Stream upload failed",
      };
    }
  }

  async generateSASUrl(
    blobName: string,
    options: SASUrlOptions = {}
  ): Promise<string> {
    try {
      const { permissions = "r", expiresInMinutes = 60 } = options;

      const blobClient = this.containerClient.getBlobClient(blobName);

      const accountName = this.extractAccountName();
      const accountKey = this.extractAccountKey();

      if (!accountName || !accountKey) {
        throw new Error(
          "Could not extract account credentials for SAS generation"
        );
      }

      const sharedKeyCredential = new StorageSharedKeyCredential(
        accountName,
        accountKey
      );

      const sasOptions = {
        containerName: this.containerName,
        blobName,
        permissions: BlobSASPermissions.parse(permissions),
        startsOn: new Date(),
        expiresOn: new Date(Date.now() + expiresInMinutes * 60 * 1000),
      };

      const sasToken = generateBlobSASQueryParameters(
        sasOptions,
        sharedKeyCredential
      ).toString();

      return `${blobClient.url}?${sasToken}`;
    } catch (error) {
      console.error("Error generating SAS URL:", error);
      throw new Error("Failed to generate SAS URL");
    }
  }

  async deleteBlob(blobName: string): Promise<boolean> {
    try {
      const blobClient = this.containerClient.getBlobClient(blobName);
      await blobClient.deleteIfExists();
      return true;
    } catch (error) {
      console.error("Error deleting blob:", error);
      return false;
    }
  }

  async blobExists(blobName: string): Promise<boolean> {
    try {
      const blobClient = this.containerClient.getBlobClient(blobName);
      return await blobClient.exists();
    } catch (error) {
      console.error("Error checking blob existence:", error);
      return false;
    }
  }

  async listBlobs(prefix?: string): Promise<string[]> {
    try {
      const blobs: string[] = [];
      const listOptions = prefix ? { prefix } : undefined;

      for await (const blob of this.containerClient.listBlobsFlat(
        listOptions
      )) {
        blobs.push(blob.name);
      }

      return blobs;
    } catch (error) {
      console.error("Error listing blobs:", error);
      return [];
    }
  }

  private generateBlobName(originalFileName: string): string {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const randomString = Math.random().toString(36).substring(2, 8);
    const extension = originalFileName.split(".").pop() || "";
    const nameWithoutExtension = originalFileName.replace(`.${extension}`, "");

    return `${timestamp}-${randomString}-${nameWithoutExtension}.${extension}`;
  }

  private extractAccountName(): string | null {
    const match = this.connectionString.match(/AccountName=([^;]+)/);
    return match ? match[1] : null;
  }

  private extractAccountKey(): string | null {
    const match = this.connectionString.match(/AccountKey=([^;]+)/);
    return match ? match[1] : null;
  }
}
