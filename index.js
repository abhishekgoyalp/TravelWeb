import express from "express";
import bodyParser from "body-parser";
import XLSX from "xlsx";
import fs from "fs";
import cors from "cors";
import nodemailer from "nodemailer";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

app.post("/contact", async (req, res) => {
  try {
    const { name, email, phone, destination, message } = req.body;
    const responseData = {
      Name: name,
      Email: email,
      Phone: phone,
      Destination: destination,
      Message: message,
    };

    const filePath = "responses.xlsx";
    let workbook;
    let worksheetName = "User Responses";
    let worksheet;

    if (fs.existsSync(filePath)) {
      workbook = XLSX.readFile(filePath);

      if (workbook.SheetNames.includes(worksheetName)) {
        worksheet = workbook.Sheets[worksheetName];
        XLSX.utils.sheet_add_json(worksheet, [responseData], {
          skipHeader: true,
          origin: -1,
        });
      } else {
        worksheet = XLSX.utils.json_to_sheet([responseData]);
        XLSX.utils.book_append_sheet(workbook, worksheet, worksheetName);
      }
    } else {
      workbook = XLSX.utils.book_new();
      worksheet = XLSX.utils.json_to_sheet([responseData]);
      XLSX.utils.book_append_sheet(workbook, worksheet, worksheetName);
    }

    XLSX.writeFile(workbook, filePath);

        let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "abhi95735@gmail.com",
        pass: "tgav jxtt zqmz vyex",
      },
    });

    const mailOptions = {
      from: `${email}`,
      to: "abhishekgoyal5855@gmail.com",
      subject: "New Contact Form Submission",
      text: `You received a new response:\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`,
    };

    await transporter.sendMail(mailOptions);
    return res.status(200).json({
      success: true,
      message: "Form submitted successfully!",
    });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error. Try again later.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
