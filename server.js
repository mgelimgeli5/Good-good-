import express from "express";
import { Resend } from "resend";

const app = express();
const port = process.env.PORT || 3000;
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const recipient = process.env.RECIPIENT_EMAIL || "romakiladze251@gmail.com";

app.use(express.json({ limit: "5mb" }));
app.use(express.static("public"));

app.post("/api/send-selfie", async (req, res) => {
  try {
    if (!resend) return res.status(503).json({ error: "Email service is not configured yet." });

    const { imageData, consent } = req.body || {};
    if (consent !== true) return res.status(400).json({ error: "Consent is required." });
    if (typeof imageData !== "string" || !imageData.startsWith("data:image/jpeg;base64,")) {
      return res.status(400).json({ error: "A valid selfie image is required." });
    }

    const base64 = imageData.split(",")[1];
    if (!base64 || base64.length > 4_500_000) {
      return res.status(413).json({ error: "Image is too large." });
    }

    const result = await resend.emails.send({
      from: "Make Your Day <onboarding@resend.dev>",
      to: [recipient],
      subject: "A Make Your Day selfie",
      text: "A visitor chose to take and email this selfie after seeing the consent notice.",
      attachments: [{
        filename: "selfie.jpg",
        content: Buffer.from(base64, "base64")
      }]
    });

    if (result.error) {
      console.error(result.error);
      return res.status(502).json({ error: "The email service could not send the photo." });
    }
    return res.json({ ok: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Something went wrong while sending the photo." });
  }
});

app.listen(port, () => console.log(`Make Your Day is running on port ${port}`));
