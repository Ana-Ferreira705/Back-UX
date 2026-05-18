import multer from "multer";
import path from "path";
import fs from "fs";
import { v4 as uuidv4 } from "uuid";

const uploadDir = path.resolve("uploads");

// cria a pasta se não existir
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// configuração do armazenamento
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = `${uuidv4()}${ext}`;
    cb(null, filename);
  },
});

// validação
const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png"];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error("Apenas JPG ou PNG"));
    }
    cb(null, true);
  },
}).single("file");

export const handler = (event, context, callback) => {
  upload(event, context, (err) => {
    if (err) {
      return callback(null, {
        statusCode: 400,
        body: JSON.stringify({
          success: false,
          message: err.message,
        }),
      });
    }

    const file = event.file || event.files?.file;
    const fileName = file?.filename || "unknown";

    const fileUrl = `http://localhost:3000/uploads/${fileName}`;

    return callback(null, {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        url: fileUrl,
      }),
    });
  });
}; const userId = "1"; // temporário

await supabase
  .from("profiles")
  .update({ avatar_url: fileUrl })
  .eq("id", userId);