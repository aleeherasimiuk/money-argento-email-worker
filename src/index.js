import PostalMime from "postal-mime";

export default {
  async email(message, env, ctx) {

    const n8nWebhookUrl =
      "WEBHOOK_URL";

    const parser = new PostalMime();

    const email = await parser.parse(message.raw);

    const payload = {
      subject: email.subject || "(Sin asunto)",
      from: email.from.address,
      fromName: email.from.name || "",
      to: email.to.map((t) => t.address).join(", "),
      text: email.text || "",
      html: email.html || "",
    };

    try {
      const response = await fetch(n8nWebhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization:
            "Basic <TOKEN>",
        },
        body: JSON.stringify(payload),
      });

      console.log(response.status);
      console.log(await response.json());
      
    } catch (error) {
      console.error("Error enviando a n8n:", error);
    }
  },
};
