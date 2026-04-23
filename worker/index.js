export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: corsHeaders(env.WEBSITE_ORIGIN),
      });
    }

    if (url.pathname !== "/api/enquiry") {
      return jsonResponse({ error: "Not found" }, 404, env);
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed" }, 405, env);
    }

    try {
      const contentType = request.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        return jsonResponse({ error: "Expected application/json" }, 400, env);
      }

      const body = await request.json();
      const {
        name = "",
        email = "",
        phone = "",
        eventDate = "",
        guests = "",
        message = "",
      } = body;

      if (!name.trim() || !email.trim() || !message.trim()) {
        return jsonResponse(
          { error: "Name, email and event details are required." },
          400,
          env
        );
      }

      const emailHtml = `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #2f2a24;">
          <h2>New Carab Catering Enquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
          <p><strong>Event date:</strong> ${escapeHtml(eventDate || "Not provided")}</p>
          <p><strong>Guest count:</strong> ${escapeHtml(String(guests || "Not provided"))}</p>
          <p><strong>Event details:</strong></p>
          <div style="white-space: pre-wrap;">${escapeHtml(message)}</div>
        </div>
      `;

      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: `Carab Catering <${env.ENQUIRY_FROM}>`,
          to: [env.ENQUIRY_TO],
          reply_to: email,
          subject: `New catering enquiry from ${name}`,
          html: emailHtml,
        }),
      });

      const resendData = await resendResponse.json();

      if (!resendResponse.ok) {
        return jsonResponse(
          {
            error: "Failed to send enquiry",
            details: resendData,
          },
          502,
          env
        );
      }

      return jsonResponse(
        { ok: true, message: "Enquiry sent successfully." },
        200,
        env
      );
    } catch (error) {
      return jsonResponse(
        { error: "Server error", details: String(error) },
        500,
        env
      );
    }
  },
};

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

function jsonResponse(data, status, env) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders(env.WEBSITE_ORIGIN),
    },
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}