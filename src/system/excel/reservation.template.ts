import * as excel4node from "excel4node";

export const reservationTemplate = () => {
  try {
    const workbook = new excel4node.Workbook();
    const worksheet = workbook.addWorksheet("Reservations");

    const fields = [
      "reservation_number",
      "user_id",
      "hotel_id",
      "room_id",
      "check_in",
      "check_out",
      "reservation_status_id",
      "price",
    ];

    const headerStyle = workbook.createStyle({
      font: {
        bold: true,
        size: 12,
      },
      fill: {
        type: "pattern",
        patternType: "solid",
        bgColor: "#4472C4",
        fgColor: "#FFFFFF",
      },
      border: {
        left: {
          style: "thin",
          color: "#000000",
        },
        right: {
          style: "thin",
          color: "#000000",
        },
        top: {
          style: "thin",
          color: "#000000",
        },
        bottom: {
          style: "thin",
          color: "#000000",
        },
      },
      alignment: {
        horizontal: "center",
        vertical: "center",
      },
    });

    fields.forEach((_, index) => {
      worksheet.column(index + 1).setWidth(30);
    });

    fields.forEach((field, index) => {
      worksheet
        .cell(1, index + 1)
        .string(field)
        .style(headerStyle);
    });

    return workbook;
  } catch (error) {
    console.error("Error creating reservation template:", error);
    throw error;
  }
};
