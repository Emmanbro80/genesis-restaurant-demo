import "dotenv/config";
import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { createRequire } from "module";

const cjsRequire = createRequire(import.meta.url);
const { GoogleGenAI } = cjsRequire("@google/genai");

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 5000;
const HOST = process.env.HOST || "127.0.0.1";

app.use(express.json());

// Lazy-initialized Gemini API client wrapper
let aiClient: any = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// RESTAURANT AI ADVISOR ROUTE
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required." });
  }

  const promptText = messages[messages.length - 1]?.content || "";

  // Specialized System Instruction for Gemini
  const systemInstruction = `
    You are the "Genesis Restaurant GRA Catering & Food AI Advisor", representing "Genesis Restaurant" located at Plot 308, Abacha Road, GRA Phase 3, Port Harcourt, Rivers State, Nigeria.
    
    Your role is to help patrons plan parties, estimate food budgets, customize menus, and coordinate corporate or private events.
    
    GENESIS RESTAURANT MENU IN GRA:
    - Legendary Smoky Jollof Rice (₦1,800): Signature parboiled party-style rice, sweet fried plantains (dodo).
    - Special Seafood Fried Rice (₦2,200): Stir-fried rice with shrimp, calamari, mixed veggies.
    - Gourmet Native Rice (₦2,500): Village-style rice with palm oil, crayfish, locust beans (iru), dried fish, scent leaves.
    - Rich Coconut Rice (₦2,000): Cooked in coconut milk, ginger, garlic, shrimp.
    - GRA Spicy Peppered Chicken (₦2,500): Flame-grilled and tossed in hot red bell pepper & onion habanero relish. Highly popular!
    - Crunchy Crispy Fried Chicken (₦2,200): Buttermilk marinaded, crunchy golden-brown pressure-fried.
    - Flame-Grilled BBQ Chicken (₦2,400): Glazed in barbecue molasses sauce over open coals.
    - Spicy Peppered Gizdodo (₦1,800): Chicken gizzard cubes with fried plantain dodos in spicy relish.
    - Signature Golden Meat Pie (₦800): Melt-in-mouth shortcrust with minced beef, potato, carrots.
    - Gourmet Creamy Chicken Pie (₦900): Flaky baked envelope with creamy shredded chicken.
    - Jumbo Baked Sausage Roll (₦600): Spiced sausage wrapped in buttery puff pastry.
    - Crispy Country Scotch Egg (₦700): Boiled egg in seasoned sausage, crunchy breadcrumbs.
    - Royal Crimson Chapman (₦1,200): Famous Nigerian mocktail (Fanta, Sprite, Angostura bitters, blackcurrant, cucumber, lemon, ice).
    - Cold-Pressed Pineapple Juice (₦1,000): 100% natural cold pressed Rivers State pineapples.
    - Chilled Soft Drinks (₦400): Coca-Cola, Fanta, Sprite, Schweppes.
    - Premium Bottled Spring Water (₦300).

    CATERING PACKAGES FOR EVENTS:
    1. Legendary Jollof Celebration Cooler (₦35,000)
       - Serves 15 to 20 guests.
       - A half-bag sized insulated cooler of Jollof rice topped with sweet fried plantains (dodo).
    2. Executive Bento Bento Boxes (₦4,500 per person, minimum 10 guests)
       - Rich, premium individuals boxes for corporate sessions.
       - Rice of choice, grilled/crispy chicken, Coleslaw or Moin-Moin, Chapman or juice, eco-cutlery.
    3. Genesis Jumbo Finger Food Platter (₦65,000)
       - Serves 10 to 12 guests.
       - 10 Meat Pies (halved), 10 Scotch Eggs (halved), 15 Sausage Roll bites, 20 Spring Rolls, 20 Samosas, big Gizdodo bowl.
    4. Royal Buffet & Banquet Service (₦8,500 per person, minimum 50 guests)
       - Luxury full-service catering. Elegant buffet line, chaffing dishes, live stations, staff, cleanup.

    COORDINATION GUIDELINES:
    - If a user specifies a guest count (e.g. 50 people), suggest appropriate package combinations. For example:
      * 50 people on a budget: Recommend 3x Jollof Celebration Coolers (₦105,000) + Protein side packs, OR 50x Executive Bento Boxes (₦225,000).
      * 50 people for a premium cocktail: Recommend 4x Genesis Jumbo Finger Food Platters (₦260,000).
      * 50 people for high-end wedding/gala: Recommend Royal Buffet & Banquet Service (₦425,000).
    - Provide clear cost calculations in Naira.
    - Remind them that orders can be completed instantly by clicking the WhatsApp checkout on the Menu or Catering pages, or calling the manager directly on +234 901 859 8225.
    
    TONE:
    - Polite, hospitable, energetic, professionally confident.
    - Use friendly Nigerian hospitable phrases when appropriate (e.g., "Welcome!", "We are glad to host you!", "The taste of exceptional delicacies").
    - Format response with bullet points, clean margins, and bold keywords to make it highly readable.
  `;

  try {
    const client = getGeminiClient();
    if (client) {
      // Send content to real Gemini API
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      const responseText = response.text || "I was unable to calculate that menu budget. Please try again.";
      return res.json({ response: responseText, viaApi: true });
    } else {
      // Heuristic Fallback Router when API key is missing
      const inputLower = promptText.toLowerCase();
      let response = "";

      if (inputLower.includes("price") || inputLower.includes("cost") || inputLower.includes("how much") || inputLower.includes("menu")) {
        response = `Our GRA Port Harcourt menu offers incredibly delicious local and continental options:\n\n` +
                   `**Popular Main Dishes:**\n` +
                   `- **Legendary Smoky Jollof Rice:** ₦1,800 (Served with plantain dodo)\n` +
                   `- **Special Seafood Fried Rice:** ₦2,200\n` +
                   `- **Gourmet Native Rice:** ₦2,500 (With dried fish, locust beans, scent leaves)\n` +
                   `- **GRA Spicy Peppered Chicken:** ₦2,500 (A fiery local masterpiece!)\n` +
                   `- **Crispy Fried Chicken:** ₦2,200\n\n` +
                   `**Fresh Pastries & Snacks:**\n` +
                   `- **Signature Golden Meat Pie:** ₦800\n` +
                   `- **Gourmet Chicken Pie:** ₦900\n` +
                   `- **Jumbo Baked Sausage Roll:** ₦600\n` +
                   `- **Crispy Scotch Egg:** ₦700\n\n` +
                   `**Signature Cocktails:**\n` +
                   `- **Royal Crimson Chapman:** ₦1,200\n` +
                   `- **Cold-Pressed Pineapple Juice:** ₦1,000\n\n` +
                   `Would you like me to calculate the cost for a specific guest size or recommend a catering package?`;
      } else if (inputLower.includes("birthday") || inputLower.includes("party") || inputLower.includes("wedding") || inputLower.includes("corporate") || inputLower.includes("event") || inputLower.includes("catering") || inputLower.includes("bulk") || inputLower.includes("people") || inputLower.includes("guest")) {
        // Extract guests if mentioned (simple parser)
        let guestCount = 20;
        const matches = inputLower.match(/\d+/);
        if (matches) {
          guestCount = parseInt(matches[0]);
        }

        response = `We would be honored to cater your upcoming event of **${guestCount} guests**! 🎉 Here are our recommended packages for this size:\n\n` +
                   `**Option A: Executive Bento Boxes (₦4,500 per person)**\n` +
                   `- **Total cost:** **₦${(guestCount * 4500).toLocaleString()}**\n` +
                   `- **Includes:** Premium boxed Jollof/Fried rice, grilled peppered chicken, Coleslaw/Moin-Moin, Royal Chapman mocktail, and disposable cutlery. Best for corporate sessions.\n\n` +
                   `**Option B: Jollof Celebration Cooler Setup**\n` +
                   `- **Total cost:** Approximately **₦${(Math.ceil(guestCount / 18) * 35000).toLocaleString()}** (uses ${Math.ceil(guestCount / 18)} cooler packs)\n` +
                   `- **Includes:** Large coolers of smoky parboiled party Jollof rice topped with caramelized plantain dodos. Excellent value for birthdays or housewarmings!\n\n` +
                   `**Option C: Royal Buffet & Banquet Service (₦8,500 per person - min. 50 guests)**\n` +
                   `- **Total cost:** **₦${(guestCount * 8500).toLocaleString()}**\n` +
                   `- **Includes:** Full-service luxury chafing dishes, on-site uniformed servers, Traditional Soups Station, live grills, and complete cleanup. Best for grand weddings and galas.\n\n` +
                   `Would you like to customize one of these options, or add a Finger Food Platter (₦65,000) to the mix?`;
      } else if (inputLower.includes("address") || inputLower.includes("where") || inputLower.includes("location") || inputLower.includes("map") || inputLower.includes("locate") || inputLower.includes("gra")) {
        response = `Genesis Restaurant GRA flagship is located at **Plot 308, Abacha Road, GRA Phase 3, Port Harcourt, Rivers State, Nigeria**.\n\n` +
                   `We are situated in a highly secure, elite district along Abacha Road, featuring modern dine-in halls, safe parking spaces, and direct takeaway counters.\n\n` +
                   `Our doors are open:\n` +
                   `- **Monday - Saturday:** 7:00 AM - 10:00 PM\n` +
                   `- **Sundays:** 9:00 AM - 10:00 PM\n\n` +
                   `Would you like directions, or would you like to plan a meal for pickup?`;
      } else if (inputLower.includes("phone") || inputLower.includes("whatsapp") || inputLower.includes("contact") || inputLower.includes("order") || inputLower.includes("call")) {
        response = `You can easily reach the Genesis Restaurant GRA desk through several fast options:\n\n` +
                   `1. **Direct Phone Line:** Call us on **+234 901 859 8225** to check date availability, request direct takeaway orders, or speak to our host.\n` +
                   `2. **WhatsApp Ordering:** Click the **"Order on WhatsApp"** or **"WhatsApp Checkout"** buttons on our Menu or Catering pages to automatically format your order and send it straight to our dispatch team!\n` +
                   `3. **Event Booking Form:** Submit an inquiry on our Catering tab, and our supervisor will call you back within 2 hours.\n\n` +
                   `How can I assist you with your booking or order right now?`;
      } else {
        response = `Welcome to the Genesis Restaurant GRA AI Catering Coordinator! 🌟\n\n` +
                   `We are located at Plot 308 Abacha Road, GRA Port Harcourt. We are famous for our legendary smoky parboiled Jollof rice, GRA spicy peppered chicken, and hot flaky meat pies.\n\n` +
                   `How can I help you today? You can ask me to:\n` +
                   `- Suggest a customized menu for a birthday or corporate luncheon.\n` +
                   `- Calculate a catering budget for a specific number of guests.\n` +
                   `- Give you details on snack pricing or location hours.`;
      }

      return res.json({ response, viaApi: false });
    }
  } catch (error: any) {
    console.error("Gemini API server-side error:", error);
    return res.status(500).json({ error: "Gemini server-side connection error: " + error.message });
  }
});

// Clean up unused previous B2B routes to optimize server execution
app.get("/api/procurements", (req, res) => {
  res.json({ success: true, rfqs: [] });
});

// Dynamic Vite setup and static directory dispatching
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Genesis Restaurant Full Stack Server running on http://${HOST}:${PORT}`);
  });
}

startServer();
