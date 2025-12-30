declare module "excel4node" {
  export class Workbook {
    constructor(options?: WorkbookOptions);
    addWorksheet(name: string, options?: WorksheetOptions): Worksheet;
    createStyle(style: Style): any;
    writeToBuffer(callback: (err: Error | null, buffer: Buffer) => void): void;
    write(fileName: string, callback?: (err: Error) => void): void;
    writeP(fileName: string): Promise<void>;
  }

  export interface WorkbookOptions {
    jszip?: any;
    defaultFont?: {
      size?: number;
      name?: string;
      color?: string;
    };
    dateFormat?: string;
    workbookView?: {
      activeTab?: number;
      firstSheet?: number;
      showHorizontalScroll?: boolean;
      showSheetTabs?: boolean;
      showVerticalScroll?: boolean;
    };
  }

  export interface WorksheetOptions {
    sheetView?: {
      pane?: {
        activePane?: string;
        state?: string;
        topLeftCell?: string;
        xSplit?: number;
        ySplit?: number;
      };
    };
  }

  export class Worksheet {
    cell(
      row: number,
      col: number,
      rowEnd?: number,
      colEnd?: number,
      merge?: boolean
    ): Cell;
    column(col: number): Column;
    row(row: number): Row;
    addImage(config: ImageConfig): void;
  }

  export interface Cell {
    string(value: string): Cell;
    number(value: number): Cell;
    formula(value: string): Cell;
    date(value: Date): Cell;
    bool(value: boolean): Cell;
    link(value: string, displayText?: string): Cell;
    style(style: any): Cell;
  }

  export interface Column {
    setWidth(width: number): void;
    hide(): void;
  }

  export interface Row {
    setHeight(height: number): void;
    hide(): void;
    filter(): void;
  }

  export interface Style {
    font?: {
      bold?: boolean;
      italics?: boolean;
      underline?: boolean;
      size?: number;
      color?: string;
      name?: string;
    };
    fill?: {
      type: string;
      patternType?: string;
      bgColor?: string;
      fgColor?: string;
    };
    border?: {
      left?: BorderStyle;
      right?: BorderStyle;
      top?: BorderStyle;
      bottom?: BorderStyle;
      diagonal?: BorderStyle;
      diagonalUp?: boolean;
      diagonalDown?: boolean;
      outline?: boolean;
    };
    alignment?: {
      horizontal?:
        | "left"
        | "center"
        | "right"
        | "fill"
        | "justify"
        | "centerContinuous"
        | "distributed";
      vertical?: "top" | "center" | "bottom" | "justify" | "distributed";
      wrapText?: boolean;
      shrinkToFit?: boolean;
      textRotation?: number;
      indent?: number;
      readingOrder?: number;
    };
    numberFormat?: string;
  }

  export interface BorderStyle {
    style?:
      | "thin"
      | "medium"
      | "thick"
      | "double"
      | "hair"
      | "dotted"
      | "dashed"
      | "dashDot"
      | "dashDotDot"
      | "slantDashDot";
    color?: string;
  }

  export interface ImageConfig {
    path: string;
    type: "picture" | "chart";
    position: {
      type: string;
      from: {
        col: number;
        colOff?: string;
        row: number;
        rowOff?: string;
      };
      to?: {
        col: number;
        colOff?: string;
        row: number;
        rowOff?: string;
      };
    };
  }
}
