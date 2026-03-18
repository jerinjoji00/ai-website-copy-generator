const typeConfig = {
	salon: {
		descriptor: "beauty and grooming studio",
		trustSignal: "Skilled stylists, hygienic setup, and premium products",
		ctaNoun: "appointment"
	},
	cafe: {
		descriptor: "neighborhood cafe",
		trustSignal: "Fresh ingredients, warm service, and consistent quality",
		ctaNoun: "table"
	},
	clinic: {
		descriptor: "patient-first healthcare clinic",
		trustSignal: "Qualified professionals, clear guidance, and ethical care",
		ctaNoun: "consultation"
	},
	"coaching center": {
		descriptor: "results-focused learning center",
		trustSignal: "Structured curriculum, doubt support, and measurable progress",
		ctaNoun: "demo class"
	},
	agency: {
		descriptor: "growth-focused service agency",
		trustSignal: "Transparent process, accountable delivery, and clear reporting",
		ctaNoun: "strategy call"
	},
	freelancer: {
		descriptor: "specialist independent consultant",
		trustSignal: "Direct communication, flexible execution, and focused expertise",
		ctaNoun: "discovery call"
	}
};

const toneGuide = {
	friendly: "Write warm, welcoming, and easy language. Use short sentences.",
	professional: "Write clear, credible, and professional language with trust-focused wording.",
	"confident-simple": "Write confidently but keep the language simple and direct."
};

const creativeAngles = [
	"local trust + clarity",
	"premium quality + easy booking",
	"results-first message + social proof",
	"problem-solution storytelling",
	"fast decision-making with clear benefits"
];

const headlineStarters = [
	"Trusted",
	"Top-rated",
	"Go-to",
	"Reliable",
	"Customer-favorite"
];

const genericHeadlineFrames = [
	"{starter} {type} in {location} for {audience}",
	"{name}: {starter} {type} experience in {location}",
	"Choose {name} for better {type} outcomes in {location}"
];

const subheadlineFrames = [
	"Built for {audience}. Focused on {goal}. Backed by {usp}",
	"Helping {audience} in {location} achieve {goal} with {usp}",
	"Clear value for {audience}: {usp}. Designed to drive {goal}"
];

const introFrames = [
	"{name} is a {descriptor} based in {location}. We help local customers choose with confidence through clear service information, transparent communication, and {usp}",
	"At {name}, we deliver a dependable {descriptor} experience in {location}. Our approach combines practical expertise, responsive support, and {usp}",
	"{name} serves {location} as a trusted {descriptor}. Customers choose us for consistent quality, honest guidance, and {usp}"
];

const ctaPrimaryFrames = [
	"Book your {ctaNoun} with {name} today and take the next step toward {goal}.",
	"Ready to move forward? Secure your {ctaNoun} with {name} now.",
	"Talk to our team today and confirm your {ctaNoun} for faster results."
];

const ctaTrustFrames = [
	"Serving {location} with verified quality, responsive support, and honest recommendations.",
	"Local customers in {location} trust us for consistency, transparency, and care.",
	"Built on reliable delivery, clear communication, and real customer satisfaction in {location}."
];

const ctaUrgencyFrames = [
	"Limited slots this week in {location}. Reach out now for faster confirmation.",
	"Appointments are filling quickly in {location}. Contact us today to avoid waiting.",
	"Priority slots are open now. Enquire today and get confirmed sooner."
];

function randomPick(list) {
	return list[Math.floor(Math.random() * list.length)];
}

function fillTemplate(template, values) {
	return template.replace(/\{(\w+)\}/g, (_, key) => values[key] || "");
}

function toList(rawText) {
	return rawText
		.split("\n")
		.map((item) => item.trim())
		.filter(Boolean);
}

function sanitizeHtml(value) {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/\"/g, "&quot;")
		.replace(/'/g, "&#39;");
}

function sentenceForService(service, audience, type) {
	const serviceLower = service.toLowerCase();

	if (type === "clinic") {
		return `Includes personalized assessment and guided care steps for ${audience}.`;
	}

	if (type === "coaching center") {
		return `Includes practical training, progress tracking, and mentor feedback for ${audience}.`;
	}

	if (type === "agency" || type === "freelancer") {
		return `Includes a clear execution plan, regular updates, and outcome-focused delivery.`;
	}

	if (serviceLower.includes("bridal") || serviceLower.includes("event")) {
		return `Designed for important occasions with expert planning and polished execution.`;
	}

	return `Designed to deliver consistent quality and a smooth experience for ${audience}.`;
}

function buildHeadline(name, type, location) {
	if (type === "clinic") {
		return `${randomPick(headlineStarters)} ${location} clinic for reliable, timely care`;
	}

	if (type === "coaching center") {
		return `${randomPick(["Build", "Develop", "Unlock"])} real confidence and results with ${name}`;
	}

	if (type === "agency" || type === "freelancer") {
		return `${randomPick(["Practical", "Focused", "Scalable"])} growth support for businesses in ${location}`;
	}

	return fillTemplate(randomPick(genericHeadlineFrames), {
		starter: randomPick(headlineStarters),
		name,
		type,
		location,
		audience: "local customers"
	});
}

function buildSubheadline(audience, goal, usp, location) {
	return fillTemplate(randomPick(subheadlineFrames), {
		audience,
		goal,
		usp,
		location
	});
}

function buildIntro(name, descriptor, location, usp) {
	return fillTemplate(randomPick(introFrames), {
		name,
		descriptor,
		location,
		usp
	});
}

function buildCTAs(name, location, ctaNoun, goal) {
	return {
		primary: fillTemplate(randomPick(ctaPrimaryFrames), { name, ctaNoun, goal }),
		trust: fillTemplate(randomPick(ctaTrustFrames), { location }),
		urgency: fillTemplate(randomPick(ctaUrgencyFrames), { location })
	};
}

function buildPromptFramework(clientData) {
	const {
		name,
		type,
		location,
		audience,
		goal,
		usp,
		services,
		tone,
		trustSignal,
		creativeAngle
	} = clientData;

	return `SYSTEM ROLE:
You are a senior website copywriter for local businesses.

CLIENT CONTEXT:
- Business Name: ${name}
- Business Type: ${type}
- Location: ${location}
- Target Audience: ${audience}
- Primary Goal: ${goal}
- Unique Selling Point: ${usp}
- Trust Signals: ${trustSignal}
- Services: ${services.join(" | ")}

TONE RULES:
${toneGuide[tone]}
Avoid generic filler. Be specific, conversion-focused, and local.
Use this creative angle for this run: ${creativeAngle}.

OUTPUT REQUIREMENTS:
1) Homepage Copy
- Headline with clear value proposition
- Sub-headline with audience + main benefit
- 80-120 word intro section

2) Services Page
- Service blocks for each listed service
- Each block must include: what it includes + why choose this service

3) CTA Section
- 1 primary booking/contact CTA
- 1 trust-building CTA
- 1 location/urgency CTA

QUALITY CHECK BEFORE FINAL ANSWER:
- Is the value proposition clear in the first line?
- Is the language business-specific and non-generic?
- Are CTAs action-oriented and easy to understand?
- Is the final copy ready to paste into a real website?

Return only final website copy with section headings.`;
}

function buildOutputHtml(data) {
	const {
		name,
		typeKey,
		typeLabel,
		location,
		audience,
		goal,
		usp,
		services,
		descriptor,
		ctaNoun,
		trustSignal,
		tone
	} = data;

	const headline = buildHeadline(name, typeKey, location);
	const subheadline = buildSubheadline(audience, goal, usp, location);
	const intro = buildIntro(name, descriptor, location, usp);
	const ctas = buildCTAs(name, location, ctaNoun, goal);
	const creativeAngle = randomPick(creativeAngles);
	const serviceItems = services
		.map((service) => {
			const includeLine = sentenceForService(service, audience, typeKey);
			return `
			<article class="service-item">
				<h4>${sanitizeHtml(service)}</h4>
				<p><strong>What is included:</strong> ${sanitizeHtml(includeLine)}</p>
				<p><strong>Why choose us:</strong> ${sanitizeHtml(trustSignal)}.</p>
			</article>
			`;
		})
		.join("");

	const promptText = buildPromptFramework({
		name,
		type: typeLabel,
		location,
		audience,
		goal,
		usp,
		services,
		tone,
		trustSignal,
		creativeAngle
	});

	return `
	<section class="result-block">
		<h2>Client Snapshot</h2>
		<p><strong>${sanitizeHtml(name)}</strong> | ${sanitizeHtml(typeLabel)} | ${sanitizeHtml(location)} | Tone: ${sanitizeHtml(tone)}</p>
		<p><strong>Creative Angle:</strong> ${sanitizeHtml(creativeAngle)}</p>
	</section>

	<section class="result-block">
		<h2>1. Homepage Copy</h2>
		<h3>${sanitizeHtml(headline)}</h3>
		<p>${sanitizeHtml(subheadline)}</p>
		<p>${sanitizeHtml(intro)}</p>
	</section>

	<section class="result-block">
		<h2>2. Services Page Copy</h2>
		${serviceItems}
	</section>

	<section class="result-block">
		<h2>3. CTA Section</h2>
		<p><strong>Primary CTA:</strong> ${sanitizeHtml(ctas.primary)}</p>
		<p><strong>Trust CTA:</strong> ${sanitizeHtml(ctas.trust)}</p>
		<p><strong>Local/Urgency CTA:</strong> ${sanitizeHtml(ctas.urgency)}</p>
	</section>

	<section class="result-block prompt-box">
		<div class="prompt-header">
			<h2>4. Reusable Prompt Framework</h2>
			<button type="button" class="copy-prompt-btn" id="copyPromptBtn" aria-label="Copy generated prompt">
				<span class="copy-icon" aria-hidden="true"></span>
				Copy Prompt
			</button>
		</div>
		<p>Copy this prompt into ChatGPT, Claude, or Gemini to generate polished client copy:</p>
		<pre id="promptOutput">${sanitizeHtml(promptText)}</pre>
	</section>
	`;
}

function copyTextFallback(text) {
	const tempArea = document.createElement("textarea");
	tempArea.value = text;
	document.body.appendChild(tempArea);
	tempArea.select();
	document.execCommand("copy");
	document.body.removeChild(tempArea);
}

function attachPromptCopyHandler() {
	const copyBtn = document.getElementById("copyPromptBtn");
	const promptOutput = document.getElementById("promptOutput");

	if (!copyBtn || !promptOutput) {
		return;
	}

	copyBtn.addEventListener("click", async () => {
		const promptText = promptOutput.textContent || "";
		const defaultMarkup = `<span class="copy-icon" aria-hidden="true"></span>Copy Prompt`;

		try {
			if (navigator.clipboard && navigator.clipboard.writeText) {
				await navigator.clipboard.writeText(promptText);
			} else {
				copyTextFallback(promptText);
			}

			copyBtn.textContent = "Copied";
		} catch (error) {
			copyTextFallback(promptText);
			copyBtn.textContent = "Copied";
		}

		setTimeout(() => {
			copyBtn.innerHTML = defaultMarkup;
		}, 1300);
	});
}

function generateCopy() {
	const name = document.getElementById("name").value.trim();
	const typeInput = document.getElementById("type").value.trim();
	const type = typeInput.toLowerCase();
	const location = document.getElementById("location").value.trim();
	const audience = document.getElementById("audience").value.trim();
	const tone = document.getElementById("tone").value.trim();
	const goal = document.getElementById("goal").value.trim();
	const servicesRaw = document.getElementById("services").value.trim();
	const usp = document.getElementById("usp").value.trim();

	const output = document.getElementById("output");

	if (!name || !type || !location || !audience || !servicesRaw || !usp) {
		output.innerHTML = `<p class="error">Please complete all fields so the copy is specific and publish-ready.</p>`;
		return;
	}

	const services = toList(servicesRaw);
	const defaults = {
		descriptor: "local business",
		trustSignal: "Reliable service and customer-first communication",
		ctaNoun: "slot"
	};
	const config = typeConfig[type] || defaults;

	output.innerHTML = buildOutputHtml({
		name,
		typeKey: type,
		typeLabel: typeInput,
		location,
		audience,
		tone,
		goal,
		services,
		usp,
		descriptor: config.descriptor,
		trustSignal: config.trustSignal,
		ctaNoun: config.ctaNoun
	});

	attachPromptCopyHandler();
}

document.getElementById("generateBtn").addEventListener("click", generateCopy);