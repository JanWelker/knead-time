export const LOCALES = ['en', 'de', 'it', 'fr', 'nl'] as const;
export type Locale = (typeof LOCALES)[number];

export interface Messages {
	app: {
		title: string;
		tagline: string;
		langLabel: string;
		themeLabel: string;
		theme_auto: string;
		theme_light: string;
		theme_dark: string;
	};
	nav: {
		plan: string;
		library: string;
		adjust: string;
		menu: string;
		back: string;
		next: string;
		see_plan: string;
		skip: string;
		restart: string;
		progress: string;
		questions: string;
	};
	ask: {
		when_question: string;
		when_lede: string;
		pizzas_question: string;
		pizzas_lede: string;
		flour_question: string;
		flour_lede: string;
		window_question: string;
		window_lede: string;
		method_question: string;
		method_lede: string;
		running_heading: string;
		running_start: string;
		running_ferment: string;
		running_flour: string;
		running_steps: string;
		fewer: string;
		more: string;
	};
	plan: {
		heading: string;
		ready_label: string;
		batch: string;
		edit_hint: string;
		more_options: string;
		more_options_label: string;
	};
	adjust: {
		heading: string;
		live: string;
		view_simple: string;
		view_all: string;
		group_when: string;
		group_batch: string;
		group_dough: string;
		group_leaven: string;
		group_proof: string;
		done: string;
	};
	library: {
		heading: string;
		intro: string;
		back: string;
	};
	form: {
		// Names the input card. Rendered sr-only: its siblings carry visible
		// headings, and this card already shows its two group legends.
		heading: string;
		section_when: string;
		section_recipe: string;
		startAt: string;
		startAt_clamped: string;
		startAt_help: string;
		startAt_now: string;
		readyBy: string;
		readyBy_help: string;
		// Names the two halves of a date+time pair. The pair's own legend says
		// which moment it is; these say which half you are in.
		field_date: string;
		field_time: string;
		info_heading: string;
		info_intro: string;
		info_q10_title: string;
		info_q10_caption: string;
		info_units_title: string;
		info_units_body: string;
		info_units_fresh: string;
		info_units_sourdough: string;
		info_units_solve: string;
		info_units_carriers: string;
		info_salt_title: string;
		info_salt_body: string;
		info_preferment_title: string;
		info_preferment_body: string;
		info_preferment_biga: string;
		info_preferment_poolish: string;
		info_preferment_wall: string;
		info_preferment_yeast: string;
		info_switch_title: string;
		info_switch_body: string;
		info_budget_title: string;
		info_budget_body: string;
		info_autolyse_title: string;
		info_autolyse_body: string;
		info_water_title: string;
		info_water_body: string;
		info_mass_title: string;
		info_mass_body: string;
		info_mass_caption_fresh: string;
		info_mass_caption_sourdough: string;
		info_round_title: string;
		info_round_body: string;
		info_fit_title: string;
		info_fit_body: string;
		info_defaults_title: string;
		info_defaults_body: string;
		info_avpn_title: string;
		info_avpn_body: string;
		info_night_title: string;
		info_night_body: string;
		info_flour_title: string;
		info_flour_body: string;
		info_flour_avpn: string;
		pizzaCount: string;
		ballWeight: string;
		ballWeight_round: string;
		ballWeight_round_help: string;
		hydration: string;
		hydration_help: string;
		salt: string;
		saltAdjustment_toggle: string;
		saltAdjustment_help: string;
		saltAdjustment_inactive: string;
		saltAdjustment_active: string;
		saltAdjustment_capped: string;
		oil: string;
		oil_help: string;
		sugar: string;
		sugar_help: string;
		yeastType: string;
		yeast_fresh: string;
		yeast_instant: string;
		yeast_active_dry: string;
		yeast_active_dry_help: string;
		yeast_sourdough: string;
		starterHydration: string;
		starterHydration_help: string;
		roomTemp: string;
		roomTemp_help: string;
		fridgeTemp: string;
		fridgeTemp_help: string;
		flour: string;
		flour_help: string;
		flour_band_weak: string;
		flour_band_sameDay: string;
		flour_band_day24: string;
		flour_band_day48: string;
		flour_band_day72: string;
		flour_band_veryStrong: string;
		'flour_supermarket-00': string;
		'flour_caputo-doppio-zero': string;
		'flour_5stagioni-napoletana': string;
		'flour_caputo-pizzeria': string;
		'flour_polselli-classica': string;
		'flour_caputo-nuvola': string;
		'flour_caputo-saccorosso': string;
		'flour_dallagiovanna-classica-oro': string;
		'flour_dallagiovanna-napoletana': string;
		'flour_caputo-cuoco': string;
		'flour_caputo-nuvola-super': string;
		'flour_dallagiovanna-uniqua-blu': string;
		flour_custom: string;
		flour_none: string;
		flour_option: string;
		flour_option_avpn: string;
		flourW: string;
		flourW_help: string;
		mixingMethod: string;
		mixingMethod_help: string;
		mixing_spiral: string;
		mixing_stand: string;
		mixing_hand: string;
		preFerment: string;
		preFerment_biga: string;
		preFerment_poolish: string;
		preFermentFlour_biga: string;
		preFermentFlour_poolish: string;
		preFerment_sum_help: string;
		preFermentTemp: string;
		preFermentTemp_toggle: string;
		preFermentTemp_help: string;
		ballProof_toggle: string;
		ballProof_help: string;
		noFridge_toggle: string;
		noFridge_help: string;
		noFridge_none: string;
		autolyse_toggle: string;
		autolyse_help: string;
		mode_help: string;
	};
	mode: {
		cold: string;
		room: string;
		cold_blurb: string;
		room_blurb: string;
	};
	steps: {
		preferment_mix_biga: string;
		preferment_mix_poolish: string;
		preferment_mix_desc_biga: string;
		preferment_temp_note: string;
		preferment_mix_desc_poolish: string;
		prep: string;
		prep_desc: string;
		prep_desc_with_preferment: string;
		prep_desc_autolyse: string;
		prep_reserve_water: string;
		autolyse: string;
		autolyse_desc: string;
		mix: string;
		mix_desc: string;
		mix_desc_with_biga: string;
		mix_desc_with_poolish: string;
		mix_desc_with_both: string;
		mix_desc_autolyse: string;
		mix_add_fresh: string;
		mix_add_instant: string;
		mix_add_active_dry: string;
		mix_add_sourdough: string;
		mix_technique_spiral: string;
		mix_technique_stand: string;
		mix_technique_hand: string;
		bulk_room: string;
		bulk_room_desc: string;
		bulk_cold: string;
		bulk_cold_desc: string;
		divide: string;
		divide_desc: string;
		proof_cold: string;
		proof_cold_desc: string;
		preferment_mix_detail: string;
		prep_detail: string;
		autolyse_detail: string;
		mix_detail: string;
		bulk_room_detail: string;
		bulk_cold_detail: string;
		divide_detail: string;
		proof_cold_detail: string;
		final_proof_detail: string;
		ready_detail: string;
		final_proof: string;
		final_proof_desc: string;
		ready: string;
		ready_desc: string;
	};
	schedule: {
		heading: string;
		verbosity_label: string;
		verbosity_descriptive: string;
		col_when: string;
		col_step: string;
		col_duration: string;
		duration_minutes: string;
		duration_hours: string;
		duration_hours_minutes: string;
		duration_range: string;
		source_timing_label: string;
		icon_active: string;
		icon_passive: string;
		window_label: string;
		window_in_band: string;
		window_split_biga: string;
		window_split_poolish: string;
		window_out_of_band: string;
		window_no_band: string;
		window_no_flour: string;
		window_overrun: string;
		window_ideal: string;
		window_use_ideal: string;
		window_limit_label: string;
		window_start_moved: string;
		window_capped_by_bake: string;
		window_started_ago: string;
		window_benefit_short: string;
		window_benefit_medium: string;
		window_benefit_long: string;
		now: string;
	};
	quality: {
		step_imperfect: string;
		flag_night: string;
		flag_cold_bulk_shifted: string;
		flag_cold_bulk_clamped_short: string;
		flag_cold_bulk_clamped_long: string;
		flag_preferment_clamped_short: string;
		flag_preferment_clamped_long: string;
		fit_heading: string;
		fit_perfect: string;
		fit_aria: string;
		factor_cold_bulk_shifted: string;
		factor_cold_bulk_clamped_short: string;
		factor_cold_bulk_clamped_long: string;
		factor_preferment_clamped_short: string;
		factor_preferment_clamped_long: string;
		factor_night_step: string;
		factor_infeasible: string;
		factor_hydration_off: string;
		factor_salt_off: string;
		factor_ball_weight_off: string;
		factor_room_temp_off: string;
		factor_fridge_temp_off: string;
		factor_yeast_extreme: string;
		factor_flour_window_off: string;
	};
	ingredients: {
		heading: string;
		flour: string;
		water: string;
		salt: string;
		oil: string;
		sugar: string;
		fresh_yeast: string;
		instant_yeast: string;
		active_dry_yeast: string;
		sourdough_starter: string;
		fresh_yeast_inline: string;
		sourdough_starter_inline: string;
		total: string;
		scale_hint: string;
		preFerment_heading_biga: string;
		preFerment_heading_poolish: string;
		preFerment_help: string;
		mainDough_heading: string;
		mainDough_help: string;
		totals_heading: string;
	};
	myRecipes: {
		heading: string;
		intro: string;
		empty: string;
		open_link: string;
		delete_label: string;
	};
	actions: {
		menu: string;
		download_ics: string;
		print: string;
		share: string;
		copied: string;
		copy_failed: string;
		share_help: string;
		save_recipe: string;
		save_recipe_prompt: string;
		save_confirm: string;
		cancel: string;
	};
	print: {
		recipe_heading: string;
		scan_to_open: string;
	};
	reminders: {
		menu_item: string;
		button: string;
		button_help: string;
		dialog_heading: string;
		dialog_intro: string;
		privacy: string;
		needs_install: string;
		unsupported: string;
		denied: string;
		none_ahead: string;
		count_one: string;
		count_many: string;
		set: string;
		update: string;
		working: string;
		done: string;
		done_no_receipt: string;
		off: string;
		off_done: string;
		lost: string;
		close: string;
		error: string;
		error_reason: string;
		error_permission: string;
		stale: string;
		receipt_title: string;
		guide: string;
	};
	reset: {
		group: string;
		menu_item: string;
		heading: string;
		intro: string;
		goes: string;
		item_recipe: string;
		item_reminders: string;
		item_view: string;
		item_verbosity: string;
		item_theme: string;
		item_language: string;
		kept: string;
		permission: string;
		confirm: string;
		working: string;
	};
	warnings: {
		// Spoken prefix so severity is not carried by colour alone.
		severity_danger: string;
		severity_info: string;
		// The stamp a warning wears on the plan's bake box, and the field its link
		// opens. Short: they are pressed onto a strip, not read as sentences.
		stamp_too_short: string;
		stamp_night_step: string;
		stamp_flour_window_long: string;
		stamp_flour_window_short: string;
		stamp_too_cold: string;
		stamp_too_warm: string;
		fix_ready_by: string;
		fix_window: string;
		fix_room_temp: string;
		too_short: string;
		too_cold: string;
		too_warm: string;
		yeast_tiny: string;
		yeast_large: string;
		night_step: string;
		flour_window_long: string;
		flour_window_short: string;
	};
	footer: {
		about: string;
		source: string;
		docs: string;
		support: string;
		license: string;
	};
	community: {
		heading: string;
		intro: string;
		empty: string;
		contribute: {
			before_md: string;
			md: string;
			between: string;
			pr: string;
			after: string;
		};
		col_name: string;
		col_date: string;
		col_pizzas: string;
		col_ball: string;
		col_hydration: string;
		col_salt: string;
		col_yeast: string;
		col_temp: string;
		col_fridge: string;
		col_preFerment: string;
		col_open: string;
		open_link: string;
		details_label: string;
	};
	pizzerias: {
		heading: string;
		intro: string;
		empty: string;
		contribute: {
			before_md: string;
			md: string;
			between: string;
			pr: string;
			after: string;
		};
		col_pizzeria: string;
		col_location: string;
		place: string;
		col_rankings: string;
		col_pizzas: string;
		col_ball: string;
		col_hydration: string;
		col_salt: string;
		col_oil: string;
		col_sugar: string;
		col_yeast: string;
		col_temp: string;
		col_fridge: string;
		col_preFerment: string;
		col_open: string;
		col_source: string;
		open_link: string;
		source_link: string;
		details_label: string;
		list_italy: string;
		list_world: string;
	};
}

const en: Messages = {
	app: {
		title: 'Knead Time',
		tagline: 'When do you want to bake? Everything works backwards from there.',
		langLabel: 'Language',
		themeLabel: 'Theme',
		theme_auto: 'System theme',
		theme_light: 'Light theme',
		theme_dark: 'Dark theme'
	},
	form: {
		heading: 'Your recipe',
		section_when: 'When',
		section_recipe: 'Recipe',
		startAt: 'Start time',
		startAt_clamped:
			'A start time after the bake makes no sense — moved it to the bake time. Pick an earlier start, or a later bake.',
		startAt_help:
			"The earliest you're available to start. Steps fit between this moment and the bake.",
		startAt_now: 'Now',
		readyBy: 'Ready to bake',
		readyBy_help: 'The moment the first pizza goes in the oven.',
		field_date: 'Date',
		field_time: 'Time',
		info_heading: 'Get nerdy: the math behind the schedule',
		info_intro:
			'Fermentation modelled as a kinetic process; the schedule runs backwards from your bake time.',
		info_q10_title: 'Q10 = 2 — rate doubles per +10 °C',
		info_q10_caption: 'Temperature factor (reference 22 °C):',
		info_units_title: 'Fermentation units',
		info_units_body:
			'Each phase contributes hours × f(T) "equivalent-hours-at-22 °C". The sum must reach a target:',
		info_units_fresh: 'Fresh yeast: 1.6 units (≈ 0.2% × 8 h at 22 °C)',
		info_units_sourdough: 'Sourdough starter: 160 units (~100× less active per gram)',
		info_units_solve:
			'Yeast percent solves the target. Shared phases (bulk, proof) have w = 1; a pre-ferment leg counts only for the yeast fraction it carries — its share of the pre-fermented flour:',
		info_units_carriers:
			'The solve is in fresh-yeast terms; the chosen carrier converts by mass at the end: instant dry ≈ one third, active dry ≈ 0.4×, sourdough starter ≈ 100× of the fresh amount.',
		info_salt_title: 'How salt affects the yeast dose',
		info_salt_body:
			'This experimental adjustment is off by default. It uses the Japi formula to estimate how much yeast you need based on the salt concentration in the water. It applies only to doughs with fresh or dry yeast and no pre-ferment, oil or sugar. Allow at least 3 hours from start to bake, all at room temperature. Hydration (H) and salt (S) are percentages of flour weight. Only the calculation of R limits S to 2–3.5%. At 3% salt, R is 1 at any hydration. Knead Time multiplies the calculated yeast percentage by R once before working out the ingredient weights. The schedule stays the same.',
		info_preferment_title: 'Pre-ferment as a fermentation phase',
		info_preferment_body:
			"Biga and poolish aren't decorative — each adds its own phase to the equivalent-hours sum, so yeast % drops to compensate. Enabled together they mature in parallel, both ending at prep, and each leg is weighted by its flour share. Reference loads at 22 °C:",
		info_preferment_biga: 'Biga: 14 h-equivalent at 22 °C',
		info_preferment_poolish: 'Poolish: 12 h-equivalent at 22 °C',
		info_preferment_wall:
			'Wall-clock duration solves back from the reference load — at the pre-ferment temperature if you set one, otherwise at room temperature — and is clamped to [8 h, 24 h]:',
		info_preferment_yeast:
			"For yeast-carried recipes (fresh or dry), all of the recipe's yeast goes into the pre-ferments — split proportional to their flour shares, none on baking day. A biga is mixed stiff at 50% hydration, a poolish pourable at 100% — both drawn from the recipe's existing flour and water budget. Sourdough ignores biga/poolish (the starter is itself the pre-ferment).",
		info_switch_title: 'Cold ↔ room switch',
		info_switch_body:
			'After reserving the longest pre-ferment, a remaining window of 16 h or more activates a cold-bulk phase at your chosen fridge temperature, far slower than the room phases (4 °C ≈ 3.5× slower than 22 °C). Shorter windows stay at room temperature. With “Keep it out of the fridge” set there is no switch: the whole window stays at room temperature, however long, and the fridge temperature and the cold ball proof are not used.',
		info_budget_title: 'How the window is divided',
		info_budget_body:
			'Fixed handwork comes off the top: 15 min prep + 15 min mix (20 in a stand mixer, 25 by hand) + 15 min divide, plus a 60 min settle and the fixed 4 h final proof in cold mode. Room mode gives a third of the remaining budget to the final proof (capped at 90 min) and the rest to bulk. Cold mode sends the whole remainder to the fridge leg, capped at 48 h. When even that does not fit, the cold leg shrinks first, then the pre-ferments — the first step never lands before your start time. With a cold ball proof the same cold leg simply moves to the other side of divide: the balls ripen in the fridge instead of the bulk.',
		info_autolyse_title: 'Autolyse rest',
		info_autolyse_body:
			'With no pre-ferment the schedule inserts a 30 min flour-and-water rest between prep and mix (a biga or poolish already rests the flour, so it is skipped there). Because no yeast is present yet, the rest is not a fermentation phase — it comes off the ferment budget like the fixed handwork does, so the solved yeast rises very slightly to keep the same total fermentation. Experts can switch it off; it stays on in beginner mode.',
		info_water_title: 'Mix-water temperature',
		info_water_body:
			'The desired-dough-temperature rule targets 23 °C after kneading, with flour assumed at room temperature. Friction is the heat the mixing adds: about 24 °C on a spiral mixer, about 18 °C in a stand mixer, about 5 °C by hand. The recommendation is clamped to [4, 35] °C:',
		info_mass_title: 'Mass balance',
		info_mass_body:
			"Baker's percentages with flour = 100%. Solve for flour from the total dough mass:",
		info_mass_caption_fresh: 'Fresh yeast — new mass added to the budget:',
		info_mass_caption_sourdough:
			'Sourdough — starter is just flour + water from the existing budget, split by its hydration (flour = mass ÷ (1 + hydration/100), the rest water):',
		info_round_title: 'Round numbers',
		info_round_body:
			'The rounding button nudges the ball weight in 0.1 g steps until the flour lands on a multiple of 100 g — 50 g for batches under 400 g flour, so small doughs keep a sensible ball weight. The ball weight stays inside its 100–600 g band, so right at those edges the flour may stay unround.',
		info_fit_title: 'The star rating',
		info_fit_body:
			'Starts at 100 points; one star per 20. Points come off when the schedule had to bend (a cold leg or pre-ferment forced off its natural length, a step stuck in the night window, an infeasible window) and when inputs leave their bands: 2.2–3.75% salt and 200–280 g balls from the AVPN disciplinare, and from contemporary Neapolitan practice 60–80% hydration, 14–30 °C room, 2-8 °C fridge, solved yeast 0.05–1.5% in fresh-yeast terms (dry yeast and starter convert first; the yeast warnings fire on that same band) — and when the window falls outside what the chosen flour tolerates. Every deduction is capped, so one wild input cannot zero the rating.',
		info_defaults_title: 'Defaults and limits',
		info_defaults_body:
			'A fresh visit starts from 6 balls of 280 g, 70 % hydration, 3 % salt, no oil or sugar, fresh yeast, a spiral mixer, Caputo Pizzeria (W 265), an autolyse rest, 22 °C in the kitchen and 4 °C in the fridge (used from a 16 h window on), baking tomorrow at 19:00. Change anything and the rest stays put. Every number is also held inside a band, silently, wherever it arrives from — typed into the form or hand-edited into a share link: 1–100 pizzas, 100–600 g balls, 50–90 % hydration, 0–5 % salt, 0–15 % oil, 0–5 % sugar, 40–150 % starter hydration, 10–35 °C room, 0–12 °C fridge, 4–35 °C pre-ferment, W 150–400, and each pre-ferment 5–80 % of the flour with 80 % across both. An emptied field reads as the band minimum rather than poisoning the maths. Nothing this app has ever written falls outside these bands, so clamping never changes what an old link meant.',
		info_avpn_title: 'Knead Time and the AVPN rules',
		info_avpn_body:
			'The star rating takes its salt and ball-weight bands from the AVPN disciplinare (2024); its other bands describe contemporary Neapolitan practice and differ from it on purpose. Per litre of water the disciplinare sets a direct dough of 1.6–1.8 kg flour (55.6–62.5 % hydration), 40–60 g salt (2.2–3.75 %), 0.1–3 g fresh yeast (dry yeast at 1:3, lievito madre under 10 % of the flour), no fat or sugar, 200–280 g balls and 12–24 h of fermentation in all, at room temperature or in cabinets at 18–20 °C. Knead Time also takes wetter doughs (60–80 %, starting at 70 %), adds a biga, a poolish and an autolyse rest, and from a 16 h window on sends the dough to the fridge — unless “Keep it out of the fridge” is set, which leaves a 24 h AVPN dough on the counter, where it solves to 1.2–1.7 g of fresh yeast per litre at 18–20 °C. An AVPN dough still scores well: 55.6 % hydration costs 4 points, not a star. A 12 h AVPN dough at 18–20 °C solves to 2.6–3.4 g of fresh yeast per litre, so the coolest corner lands just over the 3 g ceiling; a sourdough of the same length needs 16–19 % starter, above the 10 %. The yeast warnings judge a much wider band, 0.05–1.5 %. Instant yeast converts at the disciplinare’s 1:3, active dry at 1:2.5 — a distinction the disciplinare does not make. Nothing here checks a recipe for AVPN compliance.',
		info_night_title: 'Night-window guard',
		info_night_body:
			'No active step is allowed between 22:00 and 08:00. The cold-bulk leg only ever shrinks (never grows — the first step must stay at or after your start time) until mixing and shaping land in waking hours; if no length works, the schedule keeps the natural timing and warns instead.',
		info_flour_title: 'Flour strength (W)',
		info_flour_body:
			'W is the Chopin alveograph deformation energy — how much work the gluten takes before it tears. It does NOT tell you how much water the flour absorbs: that is a separate farinograph measurement driven by protein, damaged starch and pentosans. So W never touches hydration, the ingredient masses or the yeast solve here. What it does predict is fermentation tolerance. Knead Time interpolates a good window between three anchors — W 180: 2–4 h at room temperature / 6–12 h cold; W 265: 4–10 h / 16–40 h; W 310: 6–18 h / 24–72 h — in log-hours, because tolerance grows geometrically with W, and clamps rather than extrapolates past the edges. The upper edges are calibrated against the preset flours’ published fermentation ranges; the lower edge is deliberately generous, since using a strong flour for a short bake wastes the flour rather than spoiling the dough. Each band is clipped to its own regime (the app switches to cold above a 16 h window, and never without a fridge), so a weak flour offers no cold zone at all. These are hours after the final mix — the mills publish their ranges for a direct dough, which starts fermenting at the mix. With a biga or poolish, the hours it spends maturing are not counted against the band: the flour in it is the pre-ferment’s own portion, and Italian practice quotes the two separately (“biga 16 h, then 6 h”). So on the slider the band moves out by the pre-ferment’s length, the card shows both figures, and the pre-ferment’s flour is not judged at all, since the app does not ask which one goes in. A window outside the band raises a warning and costs the fit score 1.5 points per hour, capped at 12. A flour stronger than the top anchor shares its band: without a published fermentation range to anchor on, we clamp rather than invent a longer tolerance. Changing the bake time — or the flour — re-picks the window for you: the longest one that both fits before the bake and stays inside this band, floored to the hour. That figure gets a position of its own on the slider, marked from below, so you can always drag back to it. When a flour’s whole band closes before the slider’s shortest window, you get that shortest window instead. The slider itself moves between the windows Neapolitan practice actually uses — 6, 8, 12, 16, 18, 24, 36, 48 and 72 hours — plus an 80 h stop that is not a canonical time but this schedule’s own ceiling: the cold bulk caps out, so about 78 h is the longest window even a maximal pre-ferment can fill.',
		info_flour_avpn:
			'The · AVPN after a flour’s name means its mill is on the register of approved suppliers kept by the Associazione Verace Pizza Napoletana — the association behind the Vera Pizza Napoletana rules — as that register itself lists it (checked October 2026). It marks the mill, not a certificate for that particular bag, and it changes no calculation: not the band, not the window, not a gram.',
		pizzaCount: 'Pizzas',
		ballWeight: 'Ball weight (g)',
		ballWeight_round: 'Round numbers',
		ballWeight_round_help: 'Nudges the ball weight so flour and water land on tidy values.',
		hydration: 'Hydration (%)',
		hydration_help: 'Water as a percentage of flour weight.',
		salt: 'Salt (% of flour)',
		saltAdjustment_toggle: 'Adjust yeast for salt (experimental)',
		saltAdjustment_help:
			'Salt slows the rise, so less salt calls for less yeast. At 3% salt the dose is unchanged. All step times stay fixed.',
		saltAdjustment_inactive:
			'Salt adjustment paused. Allow at least 3 hours from start to bake, all at room temperature. Use fresh or dry yeast and no pre-ferment, oil or sugar.',
		saltAdjustment_active: 'Experimental salt adjustment: {amount} of yeast.',
		saltAdjustment_capped:
			'Only the adjustment is capped at {limit}; the recipe keeps your salt percentage.',
		oil: 'Oil (% of flour)',
		oil_help: 'Olive oil or similar. 0 % for a Neapolitan dough; 2–5 % for enriched styles.',
		sugar: 'Sugar (% of flour)',
		sugar_help:
			'Plain sugar or diastatic malt. 0 % for Neapolitan; ~1–2 % helps browning in cooler ovens.',
		yeastType: 'Yeast',
		yeast_fresh: 'Fresh yeast (cube)',
		yeast_instant: 'Instant dry yeast',
		yeast_active_dry: 'Active dry yeast',
		yeast_active_dry_help:
			"Dissolve active dry yeast in a little of the recipe's water for 5–10 minutes before mixing.",
		yeast_sourdough: 'Sourdough starter',
		starterHydration: 'Starter hydration (%)',
		starterHydration_help: '100% means equal flour and water.',
		roomTemp: 'Room temperature (°C)',
		roomTemp_help: 'Warmer kitchens ferment faster — this drives the math.',
		fridgeTemp: 'Fridge temperature (°C)',
		fridgeTemp_help: 'Only used during the cold-bulk phase. Home fridges run 2–7 °C.',
		flour: 'Flour',
		flour_help: 'Strength (W) sets how long the dough tolerates fermenting.',
		flour_band_weak: 'Too weak for a long ferment',
		flour_band_sameDay: 'Same day — up to 12 h',
		flour_band_day24: 'Around 24 h',
		flour_band_day48: 'Around 48 h',
		flour_band_day72: 'Long — 48 to 72 h',
		flour_band_veryStrong: 'Very strong — for biga and blends',
		'flour_supermarket-00': 'Supermarket tipo 00',
		'flour_caputo-doppio-zero': 'Caputo Doppio Zero tipo 00',
		'flour_5stagioni-napoletana': 'Le 5 Stagioni Pizza Napoletana',
		'flour_caputo-pizzeria': 'Caputo Pizzeria',
		'flour_polselli-classica': 'Polselli Classica',
		'flour_caputo-nuvola': 'Caputo Nuvola tipo 0',
		'flour_caputo-saccorosso': 'Caputo Saccorosso',
		'flour_dallagiovanna-classica-oro': 'Dallagiovanna Classica Oro',
		'flour_dallagiovanna-napoletana': 'Dallagiovanna La Napoletana',
		'flour_caputo-cuoco': 'Caputo Cuoco (Chef)',
		'flour_caputo-nuvola-super': 'Caputo Nuvola Super tipo 0',
		'flour_dallagiovanna-uniqua-blu': 'Dallagiovanna Uniqua Blu tipo 1',
		flour_custom: 'Custom strength',
		flour_none: 'Not specified',
		flour_option: '{name} (W {w})',
		flour_option_avpn: '{name} (W {w}) · AVPN',
		flourW: 'Flour strength (W)',
		flourW_help: 'Alveograph value from the bag. A higher W survives a longer ferment.',
		mixingMethod: 'Mixing',
		mixingMethod_help:
			'A spiral mixer kneads most efficiently; a stand mixer needs longer; hand kneading takes the longest and warms the dough the least — the mix step and the recommended water temperature adapt.',
		mixing_spiral: 'Spiral mixer',
		mixing_stand: 'Stand mixer',
		mixing_hand: 'By hand',
		preFerment: 'Pre-ferment',
		preFerment_biga: 'Biga (stiff, ~50% hydration)',
		preFerment_poolish: 'Poolish (loose, 100% hydration)',
		preFermentFlour_biga: 'Biga flour (% of total)',
		preFermentFlour_poolish: 'Poolish flour (% of total)',
		preFerment_sum_help: 'Together the two pre-ferments may carry at most 80% of the flour.',
		preFermentTemp: 'Pre-ferment temperature (°C)',
		preFermentTemp_toggle: 'Matures somewhere cooler (cellar, wine fridge)',
		preFermentTemp_help:
			'Where the biga or poolish sits while it matures. Cooler places stretch the maturation — the schedule and the yeast amounts account for it.',
		noFridge_toggle: 'Keep it out of the fridge (AVPN)',
		noFridge_help:
			'Ferment the whole window at room temperature, the way the AVPN disciplinare does: 12–24 h on the counter or in an 18–20 °C cabinet. Without it, windows of 16 h or more go to the fridge.',
		noFridge_none: 'Not used',
		ballProof_toggle: 'Proof the balls in the fridge',
		ballProof_help:
			'Divide before the cold phase: the balls ripen in the fridge and temper on the counter before baking. Only applies when the plan has a cold phase.',
		autolyse_toggle: 'Autolyse rest before mixing',
		autolyse_help:
			'Rest flour and water for 30 min before the salt and yeast go in — less kneading, a more extensible dough. Only when no pre-ferment is used.',
		mode_help:
			'The simple view makes 280 g dough balls and uses proven defaults for everything else: 70% hydration, 3% salt, fresh yeast.'
	},
	mode: {
		cold: 'Cold ferment',
		room: 'Room ferment',
		cold_blurb: 'Long fridge phase — flavour develops while you sleep.',
		room_blurb: 'Everything at room temperature.'
	},
	steps: {
		preferment_mix_biga: 'Mix biga',
		preferment_mix_poolish: 'Mix poolish',
		preferment_temp_note:
			'This one matures at {temp} °C instead of room temperature — the schedule already accounts for it.',
		preferment_mix_desc_biga:
			'Stir the flour, water and yeast together just until shaggy — do not knead, the biga should stay crumbly. Cover and let it mature at room temperature.',
		preferment_mix_desc_poolish:
			'Whisk the flour, water and yeast in a bowl until smooth. Cover and let it mature at room temperature.',
		prep: 'Weigh & prep',
		prep_desc: 'Weigh out each amount listed below — a scale beats measuring cups every time.',
		prep_desc_with_preferment:
			'Weigh out the remaining flour, water and salt — the pre-ferment already carries all the yeast.',
		prep_desc_autolyse:
			'Weigh the flour and water (about {water_temp} °C — chill it with ice cubes if your kitchen is warm) and mix them into a shaggy, lumpy mass with no dry flour left. No kneading yet; everything else waits for the mix.',
		prep_reserve_water:
			'Before you mix, set aside two tablespoons (about 30 g) of the weighed water — the yeast is dissolved in it later.',
		autolyse: 'Autolyse rest',
		autolyse_desc:
			'Cover the bowl and let the flour and water rest. The flour hydrates fully and gluten begins to form on its own, so the dough needs less kneading and stretches more easily later.',
		mix: 'Mix dough',
		mix_desc:
			'Dissolve the salt in the water (about {water_temp} °C — chill it with ice cubes if your kitchen is warm), stir in about a tenth of the flour, then add the yeast and the rest of the flour.',
		mix_desc_with_biga:
			'Tear the ripe biga into small pieces, add the flour and water (about {water_temp} °C — chill with ice cubes if needed) and bring everything together until cohesive, then scatter in the salt and work it in until no grains remain.',
		mix_desc_with_poolish:
			'Pour the ripe poolish over the flour, add the water (about {water_temp} °C — chill with ice cubes if needed) with the salt dissolved in it, and bring everything together.',
		mix_desc_with_both:
			'Tear the ripe biga into small pieces and pour the poolish over the flour, add the water (about {water_temp} °C — chill with ice cubes if needed) with the salt dissolved in it, and bring everything together.',
		mix_desc_autolyse:
			'Work it in until it disappears, then scatter the salt evenly over the top — dry is fine, the moisture in the dough dissolves it — and work it in until you feel no more grains.',
		mix_add_fresh:
			'Crumble the fresh yeast into the water you set aside and stir until it dissolves, then pour it over the rested dough.',
		mix_add_instant: 'Sprinkle the instant yeast evenly over the rested dough — it goes in dry.',
		mix_add_active_dry:
			'Stir the active dry yeast into the water you set aside until it dissolves, then pour it over the rested dough.',
		mix_add_sourdough: 'Spread the starter over the rested dough.',
		mix_technique_spiral:
			'Knead in the spiral mixer about 10 minutes until smooth and elastic, keeping the dough below 24 °C.',
		mix_technique_stand:
			'Knead in the stand mixer with the dough hook about 15 minutes, scraping down once or twice, until smooth and elastic — it works less efficiently than a spiral, so give it the extra time. Keep the dough below 24 °C.',
		mix_technique_hand:
			'Knead by hand about 10 minutes, rest 5, then knead another 5–10 minutes until smooth and elastic, keeping the dough below 24 °C.',
		bulk_room: 'Bulk ferment (room)',
		bulk_room_desc: 'Cover the dough and let it rise at room temperature.',
		bulk_cold: 'Bulk ferment (fridge)',
		bulk_cold_desc: 'Move the covered dough to the fridge. Long, slow fermentation.',
		divide: 'Divide & ball',
		divide_desc: 'Cut the dough into {n} equal balls of {weight} g each and shape them tight.',
		proof_cold: 'Ball proof (fridge)',
		proof_cold_desc: 'Move the covered balls to the fridge. Long, slow proof right in their box.',
		proof_cold_detail:
			'The cold slows the balls right down, so they build flavour for hours without overproofing — and they hold their shape better than a warm proof. Keep them covered so the surface does not dry out.',
		preferment_mix_detail:
			'A pre-ferment is a small starter dough that ferments ahead of the main dough. It builds flavour and strength a same-day dough cannot develop — a flat or bubbly surface after the rest is exactly what ripe looks like.',
		prep_detail:
			'Weighing everything before you start keeps the recipe exact — dough is chemistry, and a scale beats guessing every time. Keep the salt away from the yeast until they meet in the mixing bowl.',
		autolyse_detail:
			'This hands-off rest lets the flour drink up the water and start building gluten with no work from you. It makes the dough smoother, more stretchy and quicker to knead — all you do is wait.',
		mix_detail:
			'You are aiming for a smooth, elastic dough with no dry spots. If it feels sticky at first, resist adding extra flour — it comes together as the gluten develops. The water temperature matters: it sets the dough temperature for the whole fermentation. It is ready when a small piece stretches thin enough to let light through without tearing.',
		bulk_room_detail:
			'This is the main fermentation: the yeast produces gas and the dough grows and builds flavour. Keep it covered so the surface does not dry out. Warmer kitchens speed it up — the schedule already accounts for your room temperature.',
		bulk_cold_detail:
			'The fridge slows fermentation right down, so flavour builds for hours without the dough overproofing. It will keep rising slowly in the cold — that is normal, and there is no need to check on it.',
		divide_detail:
			'Cut the dough with a scraper and shape each piece into a tight, smooth ball by tucking the edges underneath. Tight balls hold their shape and rise evenly. Set them seam-side down with room to grow, and cover.',
		final_proof_detail:
			'The balls relax and puff up one last time so they will stretch without tearing. They are ready when they look pillowy and a gentle poke springs back slowly.',
		ready_detail:
			'Stretch each ball from the centre outwards, leaving the rim untouched so it keeps its air. Heat the oven with its stone or steel well ahead — a home oven needs 45 to 60 minutes to reach full temperature.',
		final_proof: 'Final proof',
		final_proof_desc: 'Let the balls rest at room temperature until they look puffy and relaxed.',
		ready: 'Shape & bake',
		ready_desc: 'Open each ball, top, and into the oven.'
	},
	schedule: {
		heading: 'Schedule',
		verbosity_label: 'Step descriptions',
		verbosity_descriptive: 'Detailed',
		col_when: 'When',
		col_step: 'Step',
		col_duration: 'Duration',
		duration_minutes: '{n} min',
		duration_hours: '{n} h',
		duration_hours_minutes: '{h} h {m} min',
		duration_range: '{low}–{high}',
		source_timing_label: 'Original: {duration}',
		icon_active: 'Active step',
		icon_passive: 'Waiting step',
		window_label: 'Fermentation window',
		window_in_band: 'Within what this flour tolerates',
		window_split_biga: 'Biga {preferment}, then {dough} of dough',
		window_split_poolish: 'Poolish {preferment}, then {dough} of dough',
		window_out_of_band: 'Outside what this flour tolerates',
		window_no_band: 'This flour is too weak for a cold ferment.',
		window_no_flour: 'Pick a flour to see its fermentation tolerance.',
		window_overrun:
			'That window would have to start before now. The longest that still fits before your bake time is {max}.',
		window_ideal: 'Best for this flour',
		window_use_ideal: 'Use best',
		window_limit_label: 'Limit set by ‘ready to bake’ time',
		window_start_moved:
			'That window pushes your start to a different day — {start}. Check you’re free then.',
		window_capped_by_bake:
			'Your bake time leaves room for {max}. This flour would take up to {band} — set a later bake time to use it.',
		window_started_ago:
			'This window started {ago} ago — move the bake time later, or pick a shorter window.',
		window_benefit_short:
			'Under 12 hours the yeast is mostly making gas. Give the dough longer and the flour’s own enzymes get time to work: starch breaks down into sugar, and the gluten relaxes.',
		window_benefit_medium:
			'Long enough for the enzymes to matter. Starch turns into sugars that deepen the flavour and colour the crust, and the gluten relaxes so the ball opens without fighting back. Long fermentation also breaks down some of the fructans in the flour, which is why many people find this dough easier to digest.',
		window_benefit_long:
			'The deep-flavour end: slow ripening builds aromas a short rise never reaches, the dough handles softly, and so little yeast is needed that nothing tastes of yeast. Returns flatten from here, and the flour’s own tolerance becomes the limit — that is what the band above is watching.',
		now: 'Now'
	},
	quality: {
		step_imperfect: 'This step deviates from the math’s natural schedule.',
		flag_night: 'Lands between 22:00 and 08:00.',
		flag_cold_bulk_shifted: 'Shortened to keep baker steps out of the night.',
		flag_cold_bulk_clamped_short: 'Window forced the cold bulk above its natural duration.',
		flag_cold_bulk_clamped_long: 'Window exceeded the cold-bulk 48 h ceiling.',
		flag_preferment_clamped_short:
			'Pre-ferment held at the 8 h floor; the kitchen is warmer than the recipe assumes.',
		flag_preferment_clamped_long:
			'Pre-ferment held at the 24 h ceiling; the kitchen is colder than the recipe assumes.',
		fit_heading: 'fit',
		fit_perfect: 'Schedule and recipe match the contemporary Neapolitan ideal.',
		fit_aria: '{stars}/5 fit, recipe rated {stars} of 5 stars',
		factor_cold_bulk_shifted: 'Cold bulk shortened by {delta} h to dodge a baker step at night.',
		factor_cold_bulk_clamped_short: 'Window forces cold bulk {delta} h above the natural duration.',
		factor_cold_bulk_clamped_long:
			'Window asks for {delta} h more cold bulk than the 48 h ceiling allows.',
		factor_preferment_clamped_short:
			'Pre-ferment {delta} h below the 8 h floor — the warm kitchen would finish it sooner, or the window forced it shorter.',
		factor_preferment_clamped_long:
			'Pre-ferment clamped to 24 h — {delta} h shorter than the kitchen wants.',
		factor_night_step: 'A baker step still lands at night even after shifting.',
		factor_infeasible: 'Window is too short to ferment the dough.',
		factor_hydration_off: 'Hydration is {delta}% outside the 60–80% contemporary range.',
		factor_salt_off: 'Salt is {delta}% outside the AVPN range of 2.2–3.75%.',
		factor_ball_weight_off: 'Ball weight is {delta} g outside the AVPN range of 200–280 g.',
		factor_room_temp_off:
			'Kitchen temperature is {delta} °C outside the 14–30 °C comfortable range.',
		factor_fridge_temp_off:
			'Fridge temperature is {delta} °C outside the 2–8 °C cold-ferment range.',
		factor_flour_window_off: 'Window sits {delta} h outside the flour’s fermentation tolerance.',
		factor_yeast_extreme: 'Solved yeast is outside the typical 0.05–1.5% range.'
	},
	ingredients: {
		heading: 'Ingredients',
		flour: 'Flour',
		water: 'Water',
		salt: 'Salt',
		oil: 'Oil',
		sugar: 'Sugar',
		fresh_yeast: 'Fresh yeast',
		instant_yeast: 'Instant dry yeast',
		active_dry_yeast: 'Active dry yeast',
		sourdough_starter: 'Sourdough starter',
		fresh_yeast_inline: 'fresh yeast',
		sourdough_starter_inline: 'sourdough starter',
		total: 'Total dough',
		scale_hint:
			'For small amounts, use a scale that reads to 0.01 g — or weigh 10× the amount and use a tenth.',
		preFerment_heading_biga: 'Biga (pre-dough)',
		preFerment_heading_poolish: 'Poolish (pre-dough)',
		preFerment_help: 'Mix the day before, leave at room temperature overnight.',
		mainDough_heading: 'Main dough',
		mainDough_help: 'Mix on baking day, together with the ripe pre-dough.',
		totals_heading: 'Totals'
	},
	myRecipes: {
		heading: 'My recipes',
		intro: 'Saved on this device — nothing leaves your browser.',
		empty: 'Nothing saved yet — use "Save recipe" in the schedule menu.',
		open_link: 'Open',
		delete_label: 'Delete'
	},
	actions: {
		menu: 'Actions',
		download_ics: 'Download .ics',
		print: 'Print / Save as PDF',
		share: 'Copy share link',
		copied: 'Copied!',
		copy_failed: 'Could not copy — the link is in the address bar.',
		share_help: 'The recipe lives in the URL — anyone with the link gets the same dough.',
		save_recipe: 'Save recipe',
		save_recipe_prompt: 'Name this recipe:',
		save_confirm: 'Save',
		cancel: 'Cancel'
	},
	print: {
		recipe_heading: 'Recipe',
		scan_to_open: 'Scan to open this recipe'
	},
	reminders: {
		menu_item: 'Remind me on this device…',
		button: 'Remind me',
		button_help: 'Get a notification on this device for every hands-on step, at its time.',
		dialog_heading: 'Step reminders on this device',
		dialog_intro:
			'A notification for every hands-on step, at its time, with the app closed. On an iPhone this needs the app on the Home Screen.',
		privacy:
			'The titles and times of your steps go to kneadtime.k8s.wlkr.ch, the one server Knead Time runs, and are deleted a day after the bake or when you turn reminders off.',
		needs_install:
			'Add Knead Time to the Home Screen from Safari’s share sheet and open it from there — a Safari tab cannot receive notifications.',
		unsupported: 'This browser cannot receive push notifications.',
		denied: 'Notifications are blocked for Knead Time in this browser’s settings.',
		none_ahead: 'Every step of this plan is already behind you — nothing left to remind you of.',
		count_one: 'One reminder: {title}, {when}.',
		count_many: '{n} reminders, the first for {title}, {when}.',
		set: 'Set reminders',
		update: 'Update reminders',
		working: 'Setting up…',
		done: 'Reminders set. A test notification is on its way.',
		done_no_receipt: 'Reminders set.',
		off: 'Turn off',
		off_done: 'Reminders turned off.',
		lost: 'This browser has dropped its subscription — that happens when the icon is removed from the Home Screen — so no reminders are set.',
		close: 'Close',
		error: 'Could not set reminders',
		error_reason: '{error}: {reason}',
		error_permission: 'permission was not granted',
		stale: 'The reminders on this device are for an earlier version of this plan.',
		receipt_title: 'Reminders set',
		guide: 'How reminders work'
	},
	reset: {
		group: 'This device',
		menu_item: 'Reset this device…',
		heading: 'Reset this device',
		intro:
			'Knead Time forgets what it remembers on this device and starts again from the first question.',
		goes: 'Forgotten:',
		item_recipe: 'the recipe you were working on',
		item_reminders:
			'step reminders — the reminder service is asked to delete this device’s schedule',
		item_view: 'simple or all options',
		item_verbosity: 'short or detailed steps',
		item_theme: 'the theme',
		item_language: 'the language',
		kept: 'Your saved recipes stay.',
		permission:
			'The browser’s permission to show notifications stays as it is: a page cannot take it back. You can change it in the browser’s settings.',
		confirm: 'Reset',
		working: 'Resetting…'
	},
	warnings: {
		severity_danger: 'Warning',
		severity_info: 'Note',
		stamp_too_short: 'Too short',
		stamp_night_step: 'Night step',
		stamp_flour_window_long: 'Flour overrun',
		stamp_flour_window_short: 'Flour underused',
		stamp_too_cold: 'Cold kitchen',
		stamp_too_warm: 'Warm kitchen',
		fix_ready_by: 'Change bake time',
		fix_window: 'Change the window',
		fix_room_temp: 'Change room temperature',
		too_short:
			'Not enough time. Pick a later moment or accept that the dough will be underproofed.',
		too_cold: 'Kitchen looks chilly — fermentation will be sluggish at this temperature.',
		too_warm: 'Kitchen looks hot — dough may overproof. Watch it closely.',
		yeast_tiny: 'Very little yeast — measure carefully (a scale that reads to 0.01 g helps).',
		yeast_large: 'Yeast is unusually high — double-check the inputs.',
		flour_window_long:
			'Longer than this flour’s strength tolerates — the gluten may break down before you bake.',
		flour_window_short: 'Shorter than this flour needs — a weaker flour would do the same job.',
		night_step:
			'A step still falls between 22:00 and 08:00. Shift the bake time so every task lands during waking hours.'
	},
	footer: {
		about: 'Time-anchored Neapolitan pizza dough calculator.',
		source: 'Source code',
		docs: 'Docs',
		support: 'Support',
		license: '© {year} Jan Welker · Licensed under Apache 2.0'
	},
	community: {
		heading: 'Community recipes',
		intro: 'Share-URLs other bakers contributed. Click a row to load that recipe.',
		empty: 'No recipes yet — be the first to contribute.',
		contribute: {
			before_md: 'Add yours by editing ',
			md: 'community.md',
			between: ' and opening a ',
			pr: 'pull request',
			after: '.'
		},
		col_name: 'Baker',
		col_date: 'Added',
		col_pizzas: 'Pizzas',
		col_ball: 'Ball',
		col_hydration: 'Hydration',
		col_salt: 'Salt',
		col_yeast: 'Yeast',
		col_temp: 'Room',
		col_fridge: 'Fridge',
		col_preFerment: 'Pre-ferment',
		col_open: 'Recipe',
		open_link: 'Open',
		details_label: 'Details'
	},
	pizzerias: {
		heading: '50 Top Pizza recipes',
		intro:
			'Dough recipes from the 50 Top Pizza guide, encoded for Knead Time. Open one and adjust the bake time to your day.',
		empty: 'No pizzerias on the list yet.',
		contribute: {
			before_md: 'Know a chef’s published recipe? Add it to ',
			md: 'pizzerias.md',
			between: ' and open a ',
			pr: 'pull request',
			after: '.'
		},
		col_pizzeria: 'Pizzeria',
		col_location: 'Location',
		place: '{city}, {country}',
		col_rankings: 'Rankings',
		col_pizzas: 'Pizzas',
		col_ball: 'Ball',
		col_hydration: 'Hydration',
		col_salt: 'Salt',
		col_oil: 'Oil',
		col_sugar: 'Sugar',
		col_yeast: 'Yeast',
		col_temp: 'Room',
		col_fridge: 'Fridge',
		col_preFerment: 'Pre-ferment',
		col_open: 'Recipe',
		col_source: 'Source',
		open_link: 'Open',
		source_link: 'Source',
		details_label: 'Details',
		list_italy: 'IT',
		list_world: 'W'
	},
	nav: {
		plan: 'Your plan',
		library: 'Recipes',
		adjust: 'Edit recipe',
		menu: 'Menu',
		back: 'Back',
		next: 'Next',
		see_plan: 'See the plan',
		skip: 'Skip to the plan',
		restart: 'Guide me',
		progress: 'Question {n} of {total}',
		questions: 'Questions'
	},
	ask: {
		when_question: 'When are you eating?',
		when_lede:
			'Every step is counted backwards from this moment, so it is the one thing worth getting right.',
		pizzas_question: 'How many pizzas?',
		pizzas_lede: 'One ball of dough each. You can change how big they are later.',
		flour_question: 'Which flour is in your cupboard?',
		flour_lede:
			'Strength is what decides how long the dough can ferment before the gluten gives out.',
		window_question: 'How long should it ferment?',
		window_lede:
			'Longer tastes better, up to the point your flour can carry. The green stretch is where this bag is happy.',
		method_question: 'How will you knead it?',
		method_lede: 'This sets how long the mixing takes and how cold your water needs to be.',
		running_heading: 'Your plan so far',
		running_start: 'You start',
		running_ferment: 'It ferments',
		running_flour: 'Flour',
		running_steps: '{n} steps',
		fewer: 'One fewer',
		more: 'One more'
	},
	plan: {
		heading: 'Your plan',
		ready_label: 'Ready to bake',
		batch: '{n} pizzas at {weight} g',
		edit_hint: 'Every underlined value opens for editing.',
		more_options: 'More options…',
		more_options_label: 'Dough, yeast, temperatures'
	},
	adjust: {
		heading: 'Adjust the recipe',
		live: 'As it stands',
		view_simple: 'Simple',
		view_all: 'All options',
		group_when: 'When',
		group_batch: 'Batch',
		group_dough: 'Dough',
		group_leaven: 'What leavens it',
		group_proof: 'Where it proofs',
		done: 'Done'
	},
	library: {
		heading: 'Start from a recipe',
		intro: 'Open one and it becomes yours: change anything you like, and the plan follows.',
		back: 'Back to your plan'
	}
};

const de: Messages = {
	app: {
		title: 'Knead Time',
		tagline: 'Wann willst du backen? Der Plan ergibt sich rückwärts.',
		langLabel: 'Sprache',
		themeLabel: 'Erscheinungsbild',
		theme_auto: 'Systemeinstellung',
		theme_light: 'Helles Design',
		theme_dark: 'Dunkles Design'
	},
	form: {
		heading: 'Dein Rezept',
		section_when: 'Wann',
		section_recipe: 'Rezept',
		startAt: 'Startzeit',
		startAt_clamped:
			'Eine Startzeit nach dem Backen ergibt keinen Sinn — sie wurde auf die Backzeit gesetzt. Wähle einen früheren Start oder ein späteres Backen.',
		startAt_help:
			'Der früheste Zeitpunkt, ab dem du Zeit hast. Die Schritte werden zwischen diesem Moment und dem Backen verteilt.',
		startAt_now: 'Jetzt',
		readyBy: 'Bereit zum Backen',
		readyBy_help: 'Der Moment, an dem die erste Pizza in den Ofen geht.',
		field_date: 'Datum',
		field_time: 'Uhrzeit',
		info_heading: 'Geek-Modus: die Mathematik hinter dem Plan',
		info_intro:
			'Gärung wird als kinetischer Prozess modelliert; der Plan läuft rückwärts von der Backzeit.',
		info_q10_title: 'Q10 = 2 — Rate verdoppelt sich pro +10 °C',
		info_q10_caption: 'Temperaturfaktor (Referenz 22 °C):',
		info_units_title: 'Gärungseinheiten',
		info_units_body:
			'Jede Phase liefert Stunden × f(T) „Äquivalentstunden bei 22 °C“. Die Summe muss ein Ziel erreichen:',
		info_units_fresh: 'Frischhefe: 1,6 Einheiten (≈ 0,2% × 8 h bei 22 °C)',
		info_units_sourdough: 'Sauerteig-Anstellgut: 160 Einheiten (~100× weniger aktiv pro Gramm)',
		info_units_solve:
			'Der Hefe-Anteil löst die Zielgleichung. Gemeinsame Phasen (Stockgare, Stückgare) haben w = 1; eine Vorteig-Phase zählt nur für den Hefe-Anteil, den sie trägt — ihren Anteil am Vorteig-Mehl:',
		info_units_carriers:
			'Gelöst wird in Frischhefe-Einheiten; der gewählte Träger wird am Ende in Masse umgerechnet: Trockenhefe (instant) ≈ ein Drittel, aktive Trockenhefe ≈ 0,4×, Sauerteig-Anstellgut ≈ 100× der Frischhefemenge.',
		info_salt_title: 'Wie Salz die Hefemenge beeinflusst',
		info_salt_body:
			'Die experimentelle Anpassung ist standardmäßig ausgeschaltet. Mit der Japi-Formel schätzt Knead Time anhand der Salzkonzentration im Wasser, wie viel Hefe du brauchst. Das gilt nur für Teige mit Frisch- oder Trockenhefe ohne Vorteig, Öl oder Zucker. Vom Start bis zum Backen müssen mindestens 3 Stunden vergehen, durchgehend bei Raumtemperatur. Hydration (H) und Salzanteil (S) sind in Prozent des Mehlgewichts angegeben. Nur für die Berechnung von R wird S auf 2–3,5 % begrenzt. Bei 3 % Salz ist R unabhängig von der Hydration gleich 1. Knead Time multipliziert den berechneten Hefeanteil einmal mit R und berechnet dann die Zutatenmengen. Der Zeitplan bleibt gleich.',
		info_preferment_title: 'Vorteig als eigene Gärphase',
		info_preferment_body:
			'Biga und Poolish sind keine Deko — jeder bringt seine eigene Phase in die Äquivalentstundensumme ein, sodass der Hefe-Anteil entsprechend sinkt. Gemeinsam aktiviert reifen sie parallel und enden beide beim Vorbereiten; jede Phase wird mit ihrem Mehlanteil gewichtet. Referenzwerte bei 22 °C:',
		info_preferment_biga: 'Biga: 14 h-Äquivalent bei 22 °C',
		info_preferment_poolish: 'Poolish: 12 h-Äquivalent bei 22 °C',
		info_preferment_wall:
			'Die Wanduhrzeit ergibt sich aus dem Referenzwert — bei der Vorteig-Temperatur, falls gesetzt, sonst bei Raumtemperatur — und wird auf [8 h, 24 h] begrenzt:',
		info_preferment_yeast:
			'Bei Rezepten mit Hefe (frisch oder trocken) landet die gesamte Hefe in den Vorteigen — aufgeteilt nach ihren Mehlanteilen, am Backtag kommt keine mehr dazu. Eine Biga wird fest bei 50% Hydration angesetzt, ein Poolish gießfähig bei 100% — beide stammen aus dem vorhandenen Mehl- und Wasserbudget des Rezepts. Sauerteig ignoriert Biga/Poolish (das Anstellgut ist selbst der Vorteig).',
		info_switch_title: 'Wechsel Kühlschrank ↔ Raum',
		info_switch_body:
			'Nachdem der längste Vorteig reserviert ist, aktiviert ein verbleibendes Fenster von 16 h oder mehr eine Kühlphase bei deiner gewählten Kühlschranktemperatur — deutlich langsamer als die Raumphasen (4 °C ≈ 3,5× langsamer als 22 °C). Kürzere Fenster bleiben bei Raumtemperatur. Mit „Ohne Kühlschrank“ gibt es keine Umschaltung: das ganze Fenster bleibt bei Raumtemperatur, egal wie lang, und die Kühlschranktemperatur und die Teiglinge im Kühlschrank werden nicht benutzt.',
		info_budget_title: 'Wie das Fenster aufgeteilt wird',
		info_budget_body:
			'Feste Handarbeit geht vorab ab: 15 min Vorbereiten + 15 min Mischen (20 in der Küchenmaschine, 25 von Hand) + 15 min Portionieren, dazu 60 min Ruhe und im Kühlmodus die feste Stückgare von 4 h. Im Raummodus bekommt die Stückgare ein Drittel des verbleibenden Budgets (höchstens 90 min), der Rest geht an die Stockgare. Im Kühlmodus wandert der gesamte Rest in die Kühlphase, begrenzt auf 48 h. Passt selbst das nicht, schrumpft zuerst die Kühlphase, dann die Vorteige — der erste Schritt liegt nie vor deiner Startzeit. Bei kalter Stückgare wandert dieselbe Kühlphase einfach auf die andere Seite des Portionierens: statt des Teigs reifen die Teiglinge im Kühlschrank.',
		info_autolyse_title: 'Autolyse-Ruhe',
		info_autolyse_body:
			'Ohne Vorteig schiebt der Zeitplan zwischen Vorbereiten und Mischen eine 30-minütige Ruhe aus Mehl und Wasser ein (eine Biga oder ein Poolish ruht das Mehl bereits, dort entfällt sie). Da noch keine Hefe im Spiel ist, ist die Ruhe keine Gärphase — sie geht wie die feste Handarbeit vom Gärbudget ab, sodass die berechnete Hefe minimal steigt, um dieselbe Gesamtgare zu halten. Profis können sie abschalten; im Einsteigermodus bleibt sie an.',
		info_water_title: 'Temperatur des Knetwassers',
		info_water_body:
			'Die Regel der gewünschten Teigtemperatur zielt auf 23 °C nach dem Kneten; das Mehl wird bei Raumtemperatur angenommen. Die Reibung ist die Wärme, die das Kneten einbringt: etwa 24 °C im Spiralkneter, etwa 18 °C in der Küchenmaschine, etwa 5 °C von Hand. Die Empfehlung ist auf [4, 35] °C begrenzt:',
		info_mass_title: 'Massenbilanz',
		info_mass_body: 'Bäckerprozente mit Mehl = 100%. Mehl wird aus der Gesamtmasse aufgelöst:',
		info_mass_caption_fresh: 'Frischhefe — zusätzliche Masse im Budget:',
		info_mass_caption_sourdough:
			'Sauerteig — Anstellgut ist nur Mehl + Wasser aus dem bestehenden Budget, aufgeteilt nach seiner Hydration (Mehl = Masse ÷ (1 + Hydration/100), der Rest Wasser):',
		info_round_title: 'Runde Zahlen',
		info_round_body:
			'Der Rundungs-Button verschiebt den Teigling in Schritten von 0,1 g, bis das Mehl auf einem Vielfachen von 100 g landet — 50 g bei Mengen unter 400 g Mehl, damit kleine Teige einen sinnvollen Teigling behalten. Der Teigling bleibt innerhalb seines Bereichs von 100–600 g, direkt an diesen Rändern kann das Mehl also unrund bleiben.',
		info_fit_title: 'Die Sterne-Bewertung',
		info_fit_body:
			'Startet bei 100 Punkten; ein Stern pro 20. Punkte gehen ab, wenn der Zeitplan sich biegen musste (Kühlphase oder Vorteig abseits der natürlichen Dauer, ein Schritt im Nachtfenster, ein nicht machbares Fenster) und wenn Eingaben ihre Bänder verlassen: 2,2–3,75% Salz und 200–280 g Teiglinge nach dem AVPN-Disciplinare, nach zeitgenössischer neapolitanischer Praxis 60–80% Hydration, 14–30 °C Raum, 2–8 °C Kühlschrank, gelöste Hefe 0,05–1,5% in Frischhefe-Einheiten (Trockenhefe und Anstellgut werden zuerst umgerechnet; die Hefe-Warnungen greifen auf demselben Band) — und wenn das Fenster außerhalb dessen liegt, was das gewählte Mehl verträgt. Jeder Abzug ist gedeckelt, sodass eine einzelne wilde Eingabe die Bewertung nicht auf null bringen kann.',
		info_defaults_title: 'Vorgaben und Grenzen',
		info_defaults_body:
			'Ein frischer Besuch startet mit 6 Ballen zu 280 g, 70 % Hydration, 3 % Salz, ohne Öl und Zucker, Frischhefe, Spiralkneter, Caputo Pizzeria (W 265), Autolyse-Rast, 22 °C in der Küche und 4 °C im Kühlschrank (ab einem Fenster von 16 h genutzt), Backen morgen um 19:00. Änderst du eines, bleibt der Rest stehen. Jede Zahl wird außerdem still in ein Band gezwungen, egal woher sie kommt — im Formular getippt oder von Hand in einen Link geschrieben: 1–100 Pizzen, 100–600 g Ballen, 50–90 % Hydration, 0–5 % Salz, 0–15 % Öl, 0–5 % Zucker, 40–150 % Anstellgut-Hydration, 10–35 °C Raum, 0–12 °C Kühlschrank, 4–35 °C Vorteig, W 150–400, und jeder Vorteig 5–80 % des Mehls, zusammen höchstens 80 %. Ein leeres Feld gilt als Bandminimum, statt die Rechnung zu vergiften. Nichts, was diese App je geschrieben hat, liegt außerhalb dieser Bänder — Begrenzen ändert also nie, was ein alter Link gemeint hat.',
		info_avpn_title: 'Knead Time und die AVPN-Regeln',
		info_avpn_body:
			'Die Sterne-Bewertung übernimmt ihre Bänder für Salz und Ballengewicht aus dem AVPN-Disciplinare (2024); die übrigen beschreiben die zeitgenössische neapolitanische Praxis und weichen absichtlich davon ab. Pro Liter Wasser schreibt das Disciplinare einen direkten Teig vor: 1,6–1,8 kg Mehl (55,6–62,5 % Hydration), 40–60 g Salz (2,2–3,75 %), 0,1–3 g Frischhefe (Trockenhefe im Verhältnis 1:3, Lievito madre unter 10 % des Mehls), kein Fett, kein Zucker, Ballen von 200–280 g und insgesamt 12–24 h Gare, bei Raumtemperatur oder in Gärschränken bei 18–20 °C. Knead Time nimmt auch feuchtere Teige (60–80 %, Vorgabe 70 %), bietet Biga, Poolish und eine Autolyse-Rast und schickt den Teig ab einem Fenster von 16 h in den Kühlschrank — außer mit „Ohne Kühlschrank“: dann bleibt ein AVPN-Teig mit 24 h auf der Arbeitsfläche und braucht bei 18–20 °C 1,2–1,7 g Frischhefe pro Liter. Ein AVPN-Teig schneidet trotzdem gut ab: 55,6 % Hydration kosten 4 Punkte, keinen Stern. Ein AVPN-Teig mit 12 h Gare bei 18–20 °C braucht 2,6–3,4 g Frischhefe pro Liter, die kühlste Ecke landet also knapp über der Obergrenze von 3 g; ein Sauerteig gleicher Dauer braucht 16–19 % Anstellgut, mehr als die 10 %. Die Hefe-Warnungen prüfen ein viel breiteres Band, 0,05–1,5 %. Instant-Trockenhefe wird im Verhältnis 1:3 des Disciplinare umgerechnet, aktive Trockenhefe mit 1:2,5 — eine Unterscheidung, die das Disciplinare nicht macht. Nichts hier prüft ein Rezept auf AVPN-Konformität.',
		info_night_title: 'Nachtfenster-Schutz',
		info_night_body:
			'Kein aktiver Schritt zwischen 22:00 und 08:00. Die Kühlgare schrumpft nur (sie wächst nie — der erste Schritt muss auf oder nach deiner Startzeit bleiben), bis Kneten und Formen in der Wachzeit liegen; hilft keine Länge, behält der Zeitplan die natürlichen Zeiten bei und warnt stattdessen.',
		info_flour_title: 'Mehlstärke (W-Wert)',
		info_flour_body:
			'Der W-Wert ist die Verformungsenergie aus dem Chopin-Alveographen — wie viel Arbeit das Klebergerüst aushält, bevor es reißt. Er sagt NICHT, wie viel Wasser das Mehl aufnimmt: das ist eine eigene Farinograph-Messung, bestimmt von Protein, beschädigter Stärke und Pentosanen. Deshalb berührt der W-Wert hier weder die Hydration noch die Zutatenmengen noch die Hefeberechnung. Er sagt die Garetoleranz voraus. Knead Time interpoliert ein gutes Zeitfenster zwischen drei Stützpunkten — W 180: 2–4 Std bei Raumtemperatur / 6–12 Std kalt; W 265: 4–10 Std / 16–40 Std; W 310: 6–18 Std / 24–72 Std — in logarithmischen Stunden, weil die Toleranz geometrisch mit dem W-Wert wächst, und begrenzt an den Rändern statt zu extrapolieren. Die Obergrenzen sind an den veröffentlichten Garezeiten der voreingestellten Mehle kalibriert; die Untergrenze ist bewusst großzügig, denn ein starkes Mehl für eine kurze Gare verschenkt das Mehl, verdirbt aber den Teig nicht. Jedes Band wird auf seinen eigenen Bereich beschnitten (ab 16 Std Fenster schaltet die App auf kalt, ohne Kühlschrank nie), ein schwaches Mehl bietet also gar keine Kühlgare an. Gemeint sind Stunden nach dem Hauptteig — die Mühlen geben ihre Zeiten für einen direkten Teig an, und der beginnt beim Kneten zu gären. Mit Biga oder Poolish zählen dessen Reifestunden nicht gegen das Band: das Mehl darin ist der eigene Anteil des Vorteigs, und in Italien werden beide Zeiten getrennt angegeben („Biga 16 Std, dann 6 Std“). Auf dem Regler rückt das Band deshalb um die Vorteigdauer nach hinten, die Karte zeigt beide Werte, und das Mehl im Vorteig wird gar nicht beurteilt, denn die App fragt nicht, welches hineinkommt. Ein Fenster außerhalb des Bandes löst eine Warnung aus und kostet 1,5 Punkte pro Stunde, gedeckelt bei 12. Ein Mehl, das stärker ist als der oberste Stützpunkt, teilt sich dessen Band: ohne veröffentlichte Garezeit als Anhaltspunkt begrenzen wir lieber, als eine längere Toleranz zu erfinden. Wenn du die Backzeit oder das Mehl änderst, wählt der Zeitplan das Fenster neu: das längste, das vor dem Backen noch Platz hat und im Band bleibt, auf volle Stunden abgerundet. Dieser Wert bekommt eine eigene Rastposition auf dem Regler, von unten markiert, sodass du jederzeit dorthin zurückziehen kannst. Schließt das Band eines Mehls schon vor dem kürzesten Fenster des Reglers, bekommst du eben dieses kürzeste. Der Regler selbst bewegt sich zwischen den Fenstern, die in Neapel tatsächlich üblich sind — 6, 8, 12, 16, 18, 24, 36, 48 und 72 Stunden — plus einer 80-h-Stellung, die keine übliche Zeit ist, sondern die Obergrenze dieses Zeitplans: die Kühlgare ist gedeckelt, also sind rund 78 h das längste Fenster, das selbst ein maximaler Vorteig füllen kann.',
		info_flour_avpn:
			'Das · AVPN hinter einem Mehlnamen heißt: Die Mühle steht im Register der zugelassenen Lieferanten der Associazione Verace Pizza Napoletana — des Verbands hinter den Regeln der Vera Pizza Napoletana —, so wie das Register selbst sie führt (Stand Oktober 2026). Es kennzeichnet die Mühle, nicht die einzelne Sorte, und ändert keine Rechnung: weder das Band noch das Zeitfenster noch ein Gramm.',
		pizzaCount: 'Pizzen',
		ballWeight: 'Teigling (g)',
		ballWeight_round: 'Runde Zahlen',
		ballWeight_round_help:
			'Passt den Teigling so an, dass Mehl und Wasser auf glatten Werten landen.',
		hydration: 'Hydration (%)',
		hydration_help: 'Wasser als Prozentanteil des Mehls.',
		salt: 'Salz (% vom Mehl)',
		saltAdjustment_toggle: 'Hefemenge an den Salzgehalt anpassen (experimentell)',
		saltAdjustment_help:
			'Salz bremst die Gärung. Mit weniger Salz brauchst du also weniger Hefe. Bei 3 % Salz bleibt die Hefemenge gleich. Die Zeiten ändern sich nicht.',
		saltAdjustment_inactive:
			'Anpassung an den Salzgehalt pausiert. Plane vom Start bis zum Backen mindestens 3 Stunden ein, durchgehend bei Raumtemperatur. Verwende Frisch- oder Trockenhefe und keinen Vorteig, kein Öl und keinen Zucker.',
		saltAdjustment_active: 'Experimentelle Anpassung an den Salzgehalt: {amount} Hefe.',
		saltAdjustment_capped:
			'Die Grenze von {limit} gilt nur für die Anpassung; im Rezept bleibt dein Salzanteil unverändert.',
		oil: 'Öl (% vom Mehl)',
		oil_help: 'Olivenöl o. ä. 0 % für Neapolitaner; 2–5 % für angereicherte Teige.',
		sugar: 'Zucker (% vom Mehl)',
		sugar_help:
			'Zucker oder diastatisches Malz. 0 % für Neapolitaner; ~1–2 % helfen in kühleren Öfen beim Bräunen.',
		yeastType: 'Hefe',
		yeast_fresh: 'Frischhefe (Würfel)',
		yeast_instant: 'Trockenhefe (instant)',
		yeast_active_dry: 'Aktive Trockenhefe',
		yeast_active_dry_help:
			'Aktive Trockenhefe vor dem Mischen 5–10 Minuten in etwas Wasser aus dem Rezept auflösen.',
		yeast_sourdough: 'Sauerteig-Anstellgut',
		starterHydration: 'Hydration Anstellgut (%)',
		starterHydration_help: '100% heißt gleich viel Mehl wie Wasser.',
		roomTemp: 'Raumtemperatur (°C)',
		roomTemp_help: 'Wärmere Küchen sind schneller — das steuert die Rechnung.',
		fridgeTemp: 'Kühlschranktemperatur (°C)',
		fridgeTemp_help: 'Nur in der Kühlgare relevant. Haushaltskühlschränke laufen bei 2–7 °C.',
		flour: 'Mehl',
		flour_help: 'Die Stärke (W-Wert) bestimmt, wie lange der Teig die Gare verträgt.',
		flour_band_weak: 'Zu schwach für lange Gare',
		flour_band_sameDay: 'Gleicher Tag — bis 12 h',
		flour_band_day24: 'Rund 24 h',
		flour_band_day48: 'Rund 48 h',
		flour_band_day72: 'Lang — 48 bis 72 h',
		flour_band_veryStrong: 'Sehr stark — für Biga und Mischungen',
		'flour_supermarket-00': 'Supermarkt-Mehl Tipo 00',
		'flour_caputo-doppio-zero': 'Caputo Doppio Zero tipo 00',
		'flour_5stagioni-napoletana': 'Le 5 Stagioni Pizza Napoletana',
		'flour_caputo-pizzeria': 'Caputo Pizzeria',
		'flour_polselli-classica': 'Polselli Classica',
		'flour_caputo-nuvola': 'Caputo Nuvola tipo 0',
		'flour_caputo-saccorosso': 'Caputo Saccorosso',
		'flour_dallagiovanna-classica-oro': 'Dallagiovanna Classica Oro',
		'flour_dallagiovanna-napoletana': 'Dallagiovanna La Napoletana',
		'flour_caputo-cuoco': 'Caputo Cuoco (Chef)',
		'flour_caputo-nuvola-super': 'Caputo Nuvola Super tipo 0',
		'flour_dallagiovanna-uniqua-blu': 'Dallagiovanna Uniqua Blu tipo 1',
		flour_custom: 'Eigener W-Wert',
		flour_none: 'Nicht angegeben',
		flour_option: '{name} (W {w})',
		flour_option_avpn: '{name} (W {w}) · AVPN',
		flourW: 'Mehlstärke (W-Wert)',
		flourW_help: 'Alveograph-Wert von der Packung. Ein höherer W-Wert übersteht eine längere Gare.',
		mixingMethod: 'Kneten',
		mixingMethod_help:
			'Ein Spiralkneter knetet am effizientesten; eine Küchenmaschine braucht länger; Handkneten dauert am längsten und erwärmt den Teig am wenigsten — der Misch-Schritt und die empfohlene Wassertemperatur passen sich an.',
		mixing_spiral: 'Spiralkneter',
		mixing_stand: 'Küchenmaschine',
		mixing_hand: 'Von Hand',
		preFerment: 'Vorteig',
		preFerment_biga: 'Biga (fest, ~50% Hydration)',
		preFerment_poolish: 'Poolish (flüssig, 100% Hydration)',
		preFermentFlour_biga: 'Biga-Mehl (% vom Gesamtmehl)',
		preFermentFlour_poolish: 'Poolish-Mehl (% vom Gesamtmehl)',
		preFerment_sum_help: 'Zusammen dürfen die beiden Vorteige höchstens 80% des Mehls tragen.',
		preFermentTemp: 'Vorteig-Temperatur (°C)',
		preFermentTemp_toggle: 'Reift an einem kühleren Ort (Keller, Weinkühlschrank)',
		preFermentTemp_help:
			'Wo die Biga oder der Poolish während der Reife steht. Kühlere Orte strecken die Reife — Zeitplan und Hefemengen berücksichtigen das.',
		noFridge_toggle: 'Ohne Kühlschrank (AVPN)',
		noFridge_help:
			'Die ganze Gare bei Raumtemperatur, wie im AVPN-Disciplinare: 12–24 h auf der Arbeitsfläche oder im Gärschrank bei 18–20 °C. Ohne diese Option kommt der Teig ab einem Fenster von 16 h in den Kühlschrank.',
		noFridge_none: 'Nicht benutzt',
		ballProof_toggle: 'Teiglinge im Kühlschrank gehen lassen',
		ballProof_help:
			'Portionieren vor der Kühlphase: die Teiglinge reifen im Kühlschrank und temperieren vor dem Backen auf der Arbeitsfläche. Wirkt nur, wenn der Plan eine Kühlphase hat.',
		autolyse_toggle: 'Autolyse-Ruhe vor dem Mischen',
		autolyse_help:
			'Mehl und Wasser 30 min ruhen lassen, bevor Salz und Hefe dazukommen — weniger Kneten, dehnbarerer Teig. Nur ohne Vorteig.',
		mode_help:
			'Die einfache Ansicht macht Teiglinge von 280 g und nutzt bewährte Standardwerte für alles Übrige: 70% Hydration, 3% Salz, Frischhefe.'
	},
	mode: {
		cold: 'Kühlschrank-Gare',
		room: 'Raumtemperatur-Gare',
		cold_blurb: 'Lange Kühlschrankphase — Aroma entwickelt sich über Nacht.',
		room_blurb: 'Alles bei Raumtemperatur.'
	},
	steps: {
		preferment_mix_biga: 'Biga ansetzen',
		preferment_mix_poolish: 'Poolish ansetzen',
		preferment_temp_note:
			'Dieser reift bei {temp} °C statt bei Raumtemperatur — der Zeitplan berücksichtigt das bereits.',
		preferment_mix_desc_biga:
			'Mehl, Wasser und Hefe nur grob vermengen, nicht kneten — die Biga soll krümelig bleiben. Abgedeckt bei Raumtemperatur reifen lassen.',
		preferment_mix_desc_poolish:
			'Mehl, Wasser und Hefe in einer Schüssel glatt verrühren. Abgedeckt bei Raumtemperatur reifen lassen.',
		prep: 'Abwiegen & vorbereiten',
		prep_desc: 'Jede unten aufgeführte Menge abwiegen — eine Waage schlägt jeden Messbecher.',
		prep_desc_with_preferment:
			'Das restliche Mehl, Wasser und Salz abwiegen — die gesamte Hefe steckt bereits im Vorteig.',
		prep_desc_autolyse:
			'Mehl und Wasser (etwa {water_temp} °C — bei warmer Küche mit Eiswürfeln kühlen) abwiegen und zu einer groben, klumpigen Masse ohne trockenes Mehl vermengen. Noch nicht kneten; alles Übrige kommt erst beim Mischen dazu.',
		prep_reserve_water:
			'Vorher zwei Esslöffel (etwa 30 g) des abgewogenen Wassers beiseitestellen — darin wird später die Hefe aufgelöst.',
		autolyse: 'Autolyse-Ruhe',
		autolyse_desc:
			'Die Schüssel abdecken und Mehl und Wasser ruhen lassen. Das Mehl quillt vollständig aus und das Gluten beginnt sich von selbst zu bilden, sodass der Teig weniger Kneten braucht und sich später leichter dehnen lässt.',
		mix: 'Teig mischen',
		mix_desc:
			'Das Salz im Wasser (etwa {water_temp} °C — bei warmer Küche mit Eiswürfeln kühlen) auflösen, etwa ein Zehntel des Mehls einrühren, dann die Hefe und das restliche Mehl dazugeben.',
		mix_desc_with_biga:
			'Die reife Biga in kleine Stücke zupfen, Mehl und Wasser (etwa {water_temp} °C — bei Bedarf mit Eiswürfeln kühlen) dazugeben und alles zu einem zusammenhängenden Teig vermengen, dann das Salz darüberstreuen und einarbeiten, bis keine Körner mehr zu spüren sind.',
		mix_desc_with_poolish:
			'Den reifen Poolish über das Mehl gießen, das Wasser (etwa {water_temp} °C — bei Bedarf mit Eiswürfeln kühlen) mit dem darin aufgelösten Salz dazugeben und alles vermengen.',
		mix_desc_with_both:
			'Die reife Biga in kleine Stücke zupfen und den Poolish über das Mehl gießen, das Wasser (etwa {water_temp} °C — bei Bedarf mit Eiswürfeln kühlen) mit dem darin aufgelösten Salz dazugeben und alles vermengen.',
		mix_desc_autolyse:
			'Einarbeiten, bis nichts mehr davon zu sehen ist, dann das Salz gleichmäßig darüberstreuen — trocken genügt, die Feuchtigkeit im Teig löst es — und einarbeiten, bis keine Körner mehr zu spüren sind.',
		mix_add_fresh:
			'Die Frischhefe in das beiseitegestellte Wasser bröseln, darin auflösen und über den geruhten Teig gießen.',
		mix_add_instant:
			'Die Trockenhefe gleichmäßig über den geruhten Teig streuen — sie kommt trocken hinein.',
		mix_add_active_dry:
			'Die aktive Trockenhefe im beiseitegestellten Wasser auflösen und über den geruhten Teig gießen.',
		mix_add_sourdough: 'Den Sauerteig auf dem geruhten Teig verteilen.',
		mix_technique_spiral:
			'Im Spiralkneter etwa 10 Minuten glatt und elastisch kneten; die Teigtemperatur dabei unter 24 °C halten.',
		mix_technique_stand:
			'In der Küchenmaschine mit dem Knethaken etwa 15 Minuten kneten und den Teig ein- bis zweimal vom Rand schaben, bis er glatt und elastisch ist — sie arbeitet weniger effizient als ein Spiralkneter, also die zusätzliche Zeit geben. Teigtemperatur unter 24 °C halten.',
		mix_technique_hand:
			'Von Hand etwa 10 Minuten kneten, 5 Minuten ruhen lassen, dann weitere 5–10 Minuten glatt und elastisch kneten; die Teigtemperatur dabei unter 24 °C halten.',
		bulk_room: 'Stockgare (Raum)',
		bulk_room_desc: 'Teig abdecken und bei Raumtemperatur gehen lassen.',
		bulk_cold: 'Stockgare (Kühlschrank)',
		bulk_cold_desc: 'Den abgedeckten Teig in den Kühlschrank stellen — lange, langsame Gare.',
		divide: 'Portionieren',
		divide_desc:
			'Den Teig in {n} gleich große Teiglinge zu je {weight} g teilen und straff rundwirken.',
		proof_cold: 'Stückgare (Kühlschrank)',
		proof_cold_desc:
			'Die abgedeckten Teiglinge in den Kühlschrank stellen. Lange, langsame Gare direkt in der Box.',
		proof_cold_detail:
			'Die Kälte bremst die Teiglinge stark aus: Sie entwickeln stundenlang Aroma, ohne zu übergaren — und halten ihre Form besser als bei warmer Gare. Abgedeckt lassen, damit die Oberfläche nicht austrocknet.',
		preferment_mix_detail:
			'Ein Vorteig ist ein kleiner Ansatzteig, der vor dem Hauptteig fermentiert. Er baut Aroma und Stärke auf, die ein Teig vom selben Tag nicht entwickeln kann — eine flache oder blasige Oberfläche nach dem Reifen ist genau das, wie reif aussieht.',
		prep_detail:
			'Wer alles vor dem Start abwiegt, hält das Rezept exakt — Teig ist Chemie, und eine Waage schlägt jedes Schätzen. Das Salz von der Hefe fernhalten, bis beide in der Rührschüssel zusammenkommen.',
		autolyse_detail:
			'Diese Ruhephase ohne Handarbeit lässt das Mehl das Wasser aufnehmen und Gluten aufbauen, ganz ohne Zutun. Der Teig wird glatter, dehnbarer und schneller zu kneten — man muss nur warten.',
		mix_detail:
			'Das Ziel ist ein glatter, elastischer Teig ohne trockene Stellen. Wirkt er anfangs klebrig, kein zusätzliches Mehl untermischen — er kommt zusammen, sobald sich das Gluten entwickelt. Die Wassertemperatur zählt: Sie bestimmt die Teigtemperatur für die gesamte Gare. Fertig ist er, wenn sich ein kleines Stück so dünn ausziehen lässt, dass Licht durchscheint, ohne dass es reißt.',
		bulk_room_detail:
			'Das ist die Hauptgare: Die Hefe produziert Gas, der Teig wächst und entwickelt Aroma. Abgedeckt lassen, damit die Oberfläche nicht austrocknet. Wärmere Küchen beschleunigen die Gare — der Zeitplan berücksichtigt die Raumtemperatur bereits.',
		bulk_cold_detail:
			'Der Kühlschrank bremst die Gare stark ab, sodass sich das Aroma über Stunden entwickelt, ohne dass der Teig übergart. Er geht in der Kälte langsam weiter auf — das ist normal, nachsehen ist nicht nötig.',
		divide_detail:
			'Den Teig mit einer Teigkarte teilen und jedes Stück zu einer straffen, glatten Kugel formen, indem die Ränder nach unten eingeschlagen werden. Straffe Teiglinge halten ihre Form und gehen gleichmäßig auf. Mit dem Schluss nach unten und genügend Abstand absetzen und abdecken.',
		final_proof_detail:
			'Die Teiglinge entspannen sich und gehen ein letztes Mal auf, damit sie sich später ohne Reißen ausziehen lassen. Sie sind bereit, wenn sie kissenweich aussehen und ein sanfter Fingerdruck langsam zurückfedert.',
		ready_detail:
			'Jeden Teigling von der Mitte nach außen ausziehen und den Rand unberührt lassen, damit er seine Luft behält. Den Ofen mit Stein oder Stahl rechtzeitig vorheizen — ein Haushaltsofen braucht 45 bis 60 Minuten bis zur vollen Temperatur.',
		final_proof: 'Stückgare',
		final_proof_desc:
			'Teiglinge bei Raumtemperatur ruhen lassen, bis sie aufgegangen und entspannt aussehen.',
		ready: 'Formen & backen',
		ready_desc: 'Teigling öffnen, belegen, in den Ofen.'
	},
	schedule: {
		heading: 'Zeitplan',
		verbosity_label: 'Schrittbeschreibungen',
		verbosity_descriptive: 'Ausführlich',
		col_when: 'Wann',
		col_step: 'Schritt',
		col_duration: 'Dauer',
		duration_minutes: '{n} Min',
		duration_hours: '{n} Std',
		duration_hours_minutes: '{h} Std {m} Min',
		duration_range: '{low}–{high}',
		source_timing_label: 'Original: {duration}',
		icon_active: 'Aktiver Schritt',
		icon_passive: 'Wartezeit',
		window_label: 'Gärfenster',
		window_in_band: 'Im Rahmen dieser Mehlstärke',
		window_split_biga: 'Biga {preferment}, dann {dough} Teig',
		window_split_poolish: 'Poolish {preferment}, dann {dough} Teig',
		window_out_of_band: 'Außerhalb dieser Mehlstärke',
		window_no_band: 'Dieses Mehl ist zu schwach für eine Kühlgare.',
		window_no_flour: 'Wähle ein Mehl, um seine Garetoleranz zu sehen.',
		window_overrun:
			'Dieses Fenster müsste in der Vergangenheit beginnen. Das längste, das bis zur Backzeit noch passt, sind {max}.',
		window_ideal: 'Optimal für dieses Mehl',
		window_use_ideal: 'Optimum wählen',
		window_limit_label: 'Grenze durch die Zeit „Bereit zum Backen“',
		window_start_moved:
			'Dieses Fenster verschiebt deinen Start auf einen anderen Tag — {start}. Prüfe, ob du dann Zeit hast.',
		window_capped_by_bake:
			'Bis zur Backzeit ist Platz für {max}. Dieses Mehl verträgt bis zu {band} — wähle eine spätere Backzeit, um das auszunutzen.',
		window_started_ago:
			'Dieses Fenster hat vor {ago} begonnen — verschiebe die Backzeit nach hinten oder wähle ein kürzeres Fenster.',
		window_benefit_short:
			'Unter 12 Stunden erzeugt die Hefe vor allem Gas. Mit mehr Zeit kommen die Enzyme des Mehls zum Zug: Stärke wird zu Zucker abgebaut, und das Klebergerüst entspannt sich.',
		window_benefit_medium:
			'Lang genug, dass die Enzyme etwas bewirken. Stärke wird zu Zucker, der Geschmack vertieft und die Kruste färbt, und der Teig entspannt sich, sodass sich der Ballen mühelos öffnen lässt. Lange Gare baut außerdem einen Teil der Fruktane im Mehl ab — deshalb empfinden viele diesen Teig als bekömmlicher.',
		window_benefit_long:
			'Das Ende mit dem meisten Geschmack: langsame Reife bildet Aromen, die eine kurze Gare nie erreicht, der Teig lässt sich weich verarbeiten, und es braucht so wenig Hefe, dass nichts nach Hefe schmeckt. Ab hier flacht der Gewinn ab, und die Mehlstärke wird zur Grenze — genau darauf achtet das Band oben.',
		now: 'Jetzt'
	},
	quality: {
		step_imperfect: 'Dieser Schritt weicht vom natürlichen Zeitplan ab.',
		flag_night: 'Liegt zwischen 22:00 und 08:00 Uhr.',
		flag_cold_bulk_shifted: 'Verkürzt, um aktive Schritte aus der Nacht zu schieben.',
		flag_cold_bulk_clamped_short:
			'Zeitfenster zwingt die Kühl-Reifezeit über die natürliche Dauer.',
		flag_cold_bulk_clamped_long:
			'Zeitfenster überschreitet die 48-Stunden-Grenze der Kühl-Reifezeit.',
		flag_preferment_clamped_short:
			'Vorteig am 8-Stunden-Limit; die Küche ist wärmer als angenommen.',
		flag_preferment_clamped_long:
			'Vorteig am 24-Stunden-Limit; die Küche ist kälter als angenommen.',
		fit_heading: 'Bewertung',
		fit_perfect: 'Zeitplan und Rezept entsprechen dem zeitgemäßen neapolitanischen Ideal.',
		fit_aria: '{stars}/5 Bewertung, Rezept mit {stars} von 5 Sternen bewertet',
		factor_cold_bulk_shifted: 'Kühl-Reifezeit um {delta} h verkürzt, um die Nacht zu meiden.',
		factor_cold_bulk_clamped_short:
			'Zeitfenster zwingt die Kühl-Reifezeit {delta} h über die natürliche Dauer.',
		factor_cold_bulk_clamped_long:
			'Zeitfenster verlangt {delta} h mehr Kühl-Reifezeit als die 48-Stunden-Grenze erlaubt.',
		factor_preferment_clamped_short:
			'Vorteig {delta} h unter dem 8-Stunden-Limit — in der warmen Küche wäre er früher reif, oder das Zeitfenster hat ihn gekürzt.',
		factor_preferment_clamped_long:
			'Vorteig auf 24 h begrenzt — {delta} h kürzer als die Küche möchte.',
		factor_night_step: 'Ein aktiver Schritt fällt trotz Verschieben in die Nacht.',
		factor_infeasible: 'Zeitfenster ist zu kurz, um den Teig zu fermentieren.',
		factor_hydration_off: 'Hydration ist {delta}% außerhalb des zeitgemäßen 60–80%-Bereichs.',
		factor_salt_off: 'Salz ist {delta}% außerhalb des AVPN-Bereichs von 2,2–3,75%.',
		factor_ball_weight_off:
			'Teiglinggewicht ist {delta} g außerhalb des AVPN-Bereichs von 200–280 g.',
		factor_room_temp_off:
			'Küchentemperatur ist {delta} °C außerhalb des komfortablen 14–30-°C-Bereichs.',
		factor_fridge_temp_off:
			'Kühlschranktemperatur ist {delta} °C außerhalb des 2–8-°C-Bereichs für Kühlreife.',
		factor_flour_window_off: 'Das Fenster liegt {delta} Std außerhalb der Garetoleranz des Mehls.',
		factor_yeast_extreme: 'Berechnete Hefemenge liegt außerhalb des typischen 0,05–1,5%-Bereichs.'
	},
	ingredients: {
		heading: 'Zutaten',
		flour: 'Mehl',
		water: 'Wasser',
		salt: 'Salz',
		oil: 'Öl',
		sugar: 'Zucker',
		fresh_yeast: 'Frischhefe',
		instant_yeast: 'Trockenhefe (instant)',
		active_dry_yeast: 'Aktive Trockenhefe',
		sourdough_starter: 'Sauerteig',
		fresh_yeast_inline: 'Frischhefe',
		sourdough_starter_inline: 'Sauerteig',
		total: 'Gesamtteig',
		scale_hint:
			'Für kleine Mengen nimm eine Feinwaage mit 0,01 g Auflösung — oder wiege die zehnfache Menge ab und nimm ein Zehntel davon.',
		preFerment_heading_biga: 'Biga (Vorteig)',
		preFerment_heading_poolish: 'Poolish (Vorteig)',
		preFerment_help: 'Am Vorabend ansetzen, über Nacht bei Raumtemperatur reifen lassen.',
		mainDough_heading: 'Hauptteig',
		mainDough_help: 'Am Backtag zusammen mit dem reifen Vorteig vermengen.',
		totals_heading: 'Gesamt'
	},
	myRecipes: {
		heading: 'Meine Rezepte',
		intro: 'Auf diesem Gerät gespeichert — nichts verlässt deinen Browser.',
		empty: 'Noch nichts gespeichert — nutze „Rezept speichern“ im Zeitplan-Menü.',
		open_link: 'Öffnen',
		delete_label: 'Löschen'
	},
	actions: {
		menu: 'Aktionen',
		download_ics: '.ics herunterladen',
		print: 'Drucken / als PDF',
		share: 'Link kopieren',
		copied: 'Kopiert!',
		copy_failed: 'Kopieren nicht möglich — der Link steht in der Adressleiste.',
		share_help: 'Das Rezept steckt in der URL — wer den Link hat, hat denselben Teig.',
		save_recipe: 'Rezept speichern',
		save_recipe_prompt: 'Name für dieses Rezept:',
		save_confirm: 'Speichern',
		cancel: 'Abbrechen'
	},
	print: {
		recipe_heading: 'Rezept',
		scan_to_open: 'Scanne, um das Rezept zu öffnen'
	},
	reminders: {
		menu_item: 'Auf diesem Gerät erinnern…',
		button: 'Erinnere mich',
		button_help:
			'Auf diesem Gerät für jeden Handgriff eine Benachrichtigung zu seiner Zeit bekommen.',
		dialog_heading: 'Schritt-Erinnerungen auf diesem Gerät',
		dialog_intro:
			'Eine Benachrichtigung für jeden aktiven Schritt, zu seiner Zeit, auch bei geschlossener App. Auf dem iPhone muss die App dafür auf dem Home-Bildschirm liegen.',
		privacy:
			'Die Titel und Zeiten deiner Schritte gehen an kneadtime.k8s.wlkr.ch, den einen Server, den Knead Time betreibt, und werden einen Tag nach dem Backen oder beim Abschalten der Erinnerungen gelöscht.',
		needs_install:
			'Lege Knead Time über das Teilen-Menü von Safari auf den Home-Bildschirm und öffne es von dort — ein Safari-Tab kann keine Benachrichtigungen empfangen.',
		unsupported: 'Dieser Browser kann keine Push-Benachrichtigungen empfangen.',
		denied:
			'Benachrichtigungen für Knead Time sind in den Einstellungen dieses Browsers blockiert.',
		none_ahead:
			'Jeder Schritt dieses Plans liegt schon hinter dir — nichts mehr, woran zu erinnern wäre.',
		count_one: 'Eine Erinnerung: {title}, {when}.',
		count_many: '{n} Erinnerungen, die erste für {title}, {when}.',
		set: 'Erinnerungen einrichten',
		update: 'Erinnerungen aktualisieren',
		working: 'Wird eingerichtet…',
		done: 'Erinnerungen eingerichtet. Eine Test-Benachrichtigung ist unterwegs.',
		done_no_receipt: 'Erinnerungen eingerichtet.',
		off: 'Abschalten',
		off_done: 'Erinnerungen abgeschaltet.',
		lost: 'Dieser Browser hat sein Abonnement verloren — das passiert, wenn das Symbol vom Home-Bildschirm entfernt wird. Es sind also keine Erinnerungen eingerichtet.',
		close: 'Schließen',
		error: 'Erinnerungen konnten nicht eingerichtet werden',
		error_reason: '{error}: {reason}',
		error_permission: 'die Berechtigung wurde nicht erteilt',
		stale: 'Die Erinnerungen auf diesem Gerät gehören zu einer früheren Version dieses Plans.',
		receipt_title: 'Erinnerungen eingerichtet',
		guide: 'So funktionieren Erinnerungen'
	},
	reset: {
		group: 'Dieses Gerät',
		menu_item: 'Dieses Gerät zurücksetzen…',
		heading: 'Dieses Gerät zurücksetzen',
		intro:
			'Knead Time vergisst, was es sich auf diesem Gerät gemerkt hat, und beginnt wieder bei der ersten Frage.',
		goes: 'Vergessen wird:',
		item_recipe: 'das Rezept, an dem du gerade arbeitest',
		item_reminders:
			'die Schritt-Erinnerungen — der Server für die Erinnerungen wird gebeten, den Plan dieses Geräts zu löschen',
		item_view: 'einfach oder alle Optionen',
		item_verbosity: 'kurze oder ausführliche Schritte',
		item_theme: 'das Erscheinungsbild',
		item_language: 'die Sprache',
		kept: 'Deine gespeicherten Rezepte bleiben.',
		permission:
			'Die Erlaubnis des Browsers, Benachrichtigungen zu zeigen, bleibt bestehen: Eine Webseite kann sie nicht zurücknehmen. Du kannst sie in den Einstellungen des Browsers ändern.',
		confirm: 'Zurücksetzen',
		working: 'Wird zurückgesetzt…'
	},
	warnings: {
		severity_danger: 'Warnung',
		severity_info: 'Hinweis',
		stamp_too_short: 'Zu kurz',
		stamp_night_step: 'Nachtschritt',
		stamp_flour_window_long: 'Mehl überfordert',
		stamp_flour_window_short: 'Mehl unterfordert',
		stamp_too_cold: 'Kühle Küche',
		stamp_too_warm: 'Warme Küche',
		fix_ready_by: 'Backzeit ändern',
		fix_window: 'Gärfenster ändern',
		fix_room_temp: 'Raumtemperatur ändern',
		too_short:
			'Zu wenig Zeit. Wähle einen späteren Zeitpunkt oder akzeptiere, dass der Teig unfertig sein wird.',
		too_cold: 'Die Küche sieht kühl aus — die Gare wird zäh.',
		too_warm: 'Die Küche sieht warm aus — Achtung Übergare.',
		yeast_tiny: 'Sehr wenig Hefe — eine Feinwaage (0,01 g) hilft.',
		yeast_large: 'Sehr viel Hefe — kurz die Eingaben prüfen.',
		flour_window_long:
			'Länger, als diese Mehlstärke verträgt — das Klebergerüst kann vor dem Backen abbauen.',
		flour_window_short: 'Kürzer, als dieses Mehl braucht — ein schwächeres Mehl täte es genauso.',
		night_step:
			'Ein Schritt fällt noch zwischen 22:00 und 08:00. Verschiebe die Backzeit, damit alle Aufgaben tagsüber liegen.'
	},
	footer: {
		about: 'Zeit-orientierter Rechner für neapolitanischen Pizzateig.',
		source: 'Quellcode',
		docs: 'Dokumentation',
		support: 'Support',
		license: '© {year} Jan Welker · Lizenziert unter Apache 2.0'
	},
	community: {
		heading: 'Community-Rezepte',
		intro: 'Share-URLs anderer Bäcker. Klicke eine Zeile, um das Rezept zu laden.',
		empty: 'Noch keine Rezepte — sei der erste Beitrag.',
		contribute: {
			before_md: 'Trage dich ein, indem du ',
			md: 'community.md',
			between: ' bearbeitest und einen ',
			pr: 'Pull Request',
			after: ' öffnest.'
		},
		col_name: 'Bäcker:in',
		col_date: 'Hinzugefügt',
		col_pizzas: 'Pizzen',
		col_ball: 'Teigling',
		col_hydration: 'Hydration',
		col_salt: 'Salz',
		col_yeast: 'Hefe',
		col_temp: 'Raum',
		col_fridge: 'Kühlschrank',
		col_preFerment: 'Vorteig',
		col_open: 'Rezept',
		open_link: 'Öffnen',
		details_label: 'Details'
	},
	pizzerias: {
		heading: '50-Top-Pizza-Rezepte',
		intro:
			'Teigrezepte aus dem 50-Top-Pizza-Führer, codiert für Knead Time. Öffne ein Rezept und passe die Backzeit an.',
		empty: 'Noch keine Pizzerien auf der Liste.',
		contribute: {
			before_md: 'Kennst du das veröffentlichte Rezept eines Pizzaiolos? Trage es in ',
			md: 'pizzerias.md',
			between: ' ein und öffne einen ',
			pr: 'Pull Request',
			after: '.'
		},
		col_pizzeria: 'Pizzeria',
		col_location: 'Ort',
		place: '{city}, {country}',
		col_rankings: 'Platzierungen',
		col_pizzas: 'Pizzen',
		col_ball: 'Teigling',
		col_hydration: 'Hydration',
		col_salt: 'Salz',
		col_oil: 'Öl',
		col_sugar: 'Zucker',
		col_yeast: 'Hefe',
		col_temp: 'Raum',
		col_fridge: 'Kühlschrank',
		col_preFerment: 'Vorteig',
		col_open: 'Rezept',
		col_source: 'Quelle',
		open_link: 'Öffnen',
		source_link: 'Quelle',
		details_label: 'Details',
		list_italy: 'IT',
		list_world: 'Welt'
	},
	nav: {
		plan: 'Dein Plan',
		library: 'Rezepte',
		adjust: 'Rezept bearbeiten',
		menu: 'Menü',
		back: 'Zurück',
		next: 'Weiter',
		see_plan: 'Zum Plan',
		skip: 'Direkt zum Plan',
		restart: 'Schritt für Schritt planen',
		progress: 'Frage {n} von {total}',
		questions: 'Fragen'
	},
	ask: {
		when_question: 'Wann willst du essen?',
		when_lede:
			'Jeder Schritt wird von diesem Moment rückwärts gerechnet — das ist die eine Angabe, die sitzen sollte.',
		pizzas_question: 'Wie viele Pizzen?',
		pizzas_lede: 'Ein Teigling pro Pizza. Wie groß die werden, kannst du später ändern.',
		flour_question: 'Welches Mehl steht in deinem Schrank?',
		flour_lede:
			'Die Stärke entscheidet, wie lange der Teig gären kann, bevor das Klebergerüst nachgibt.',
		window_question: 'Wie lange soll er gären?',
		window_lede:
			'Länger schmeckt besser — so weit, wie dein Mehl es trägt. Im grünen Bereich fühlt sich diese Packung wohl.',
		method_question: 'Wie knetest du?',
		method_lede: 'Das bestimmt, wie lange das Kneten dauert und wie kalt dein Wasser sein muss.',
		running_heading: 'Dein Plan bisher',
		running_start: 'Du startest',
		running_ferment: 'Er gärt',
		running_flour: 'Mehl',
		running_steps: '{n} Schritte',
		fewer: 'Eine weniger',
		more: 'Eine mehr'
	},
	plan: {
		heading: 'Dein Plan',
		ready_label: 'Bereit zum Backen',
		batch: '{n} Pizzen zu je {weight} g',
		edit_hint: 'Jeder unterstrichene Wert lässt sich bearbeiten.',
		more_options: 'Weitere Optionen…',
		more_options_label: 'Teig, Hefe, Temperaturen'
	},
	adjust: {
		heading: 'Rezept anpassen',
		live: 'Aktueller Stand',
		view_simple: 'Einfach',
		view_all: 'Alle Optionen',
		group_when: 'Wann',
		group_batch: 'Menge',
		group_dough: 'Teig',
		group_leaven: 'Was den Teig treibt',
		group_proof: 'Wo er gärt',
		done: 'Fertig'
	},
	library: {
		heading: 'Mit einem Rezept starten',
		intro: 'Öffne eins und es gehört dir: Ändere, was du willst — der Plan zieht mit.',
		back: 'Zurück zu deinem Plan'
	}
};

const it: Messages = {
	app: {
		title: 'Knead Time',
		tagline: 'Quando vuoi infornare? Tutto si calcola a ritroso.',
		langLabel: 'Lingua',
		themeLabel: 'Tema',
		theme_auto: 'Tema di sistema',
		theme_light: 'Tema chiaro',
		theme_dark: 'Tema scuro'
	},
	form: {
		heading: 'La tua ricetta',
		section_when: 'Quando',
		section_recipe: 'Ricetta',
		startAt: 'Ora di inizio',
		startAt_clamped:
			'Un orario di inizio dopo la cottura non ha senso — è stato spostato all’ora di cottura. Scegli un inizio prima o una cottura più tardi.',
		startAt_help:
			'Il primo momento in cui sei disponibile. I passaggi si distribuiscono tra questo momento e la cottura.',
		startAt_now: 'Adesso',
		readyBy: 'Pronto da infornare',
		readyBy_help: "L'istante in cui la prima pizza entra nel forno.",
		field_date: 'Data',
		field_time: 'Ora',
		info_heading: 'Modalità nerd: la matematica dietro il programma',
		info_intro:
			"Lievitazione modellata come processo cinetico; il programma scorre a ritroso dall'ora di cottura.",
		info_q10_title: 'Q10 = 2 — la velocità raddoppia ogni +10 °C',
		info_q10_caption: 'Fattore di temperatura (riferimento 22 °C):',
		info_units_title: 'Unità di lievitazione',
		info_units_body:
			'Ogni fase apporta ore × f(T) "ore-equivalenti a 22 °C". La somma deve raggiungere un obiettivo:',
		info_units_fresh: 'Lievito di birra fresco: 1,6 unità (≈ 0,2% × 8 h a 22 °C)',
		info_units_sourdough: 'Lievito madre: 160 unità (~100× meno attivo per grammo)',
		info_units_solve:
			'La percentuale di lievito risolve il target. Le fasi condivise (puntata, appretto) hanno w = 1; la fase di un preimpasto conta solo per la frazione di lievito che trasporta — la sua quota di farina prefermentata:',
		info_units_carriers:
			'Il calcolo è in termini di lievito fresco; il tipo scelto viene convertito in massa alla fine: secco istantaneo ≈ un terzo, secco attivo ≈ 0,4×, lievito madre ≈ 100× della quantità di fresco.',
		info_salt_title: 'Come il sale influisce sulla dose di lievito',
		info_salt_body:
			'Questa correzione sperimentale è disattivata per impostazione predefinita. La formula di Japi stima la dose di lievito in base alla concentrazione di sale nell’acqua. Vale solo per impasti con lievito di birra fresco o secco, senza preimpasto, olio o zucchero. Dall’inizio alla cottura devono passare almeno 3 ore, tutte a temperatura ambiente. L’idratazione (H) e il sale (S) si esprimono in percentuale sul peso della farina. Solo nel calcolo di R si limita S all’intervallo 2–3,5%. Con il 3% di sale, R vale 1 a qualsiasi idratazione. Prima di calcolare il peso degli ingredienti, Knead Time moltiplica per R la percentuale di lievito già calcolata, una sola volta. Gli orari restano gli stessi.',
		info_preferment_title: 'Preimpasto come fase di lievitazione',
		info_preferment_body:
			'Biga e poolish non sono decorativi — ognuno aggiunge la propria fase alla somma di ore-equivalenti, quindi la percentuale di lievito scende di conseguenza. Attivati insieme maturano in parallelo, terminando entrambi alla preparazione; ogni fase è pesata per la sua quota di farina. Carichi di riferimento a 22 °C:',
		info_preferment_biga: 'Biga: 14 h-equivalenti a 22 °C',
		info_preferment_poolish: 'Poolish: 12 h-equivalenti a 22 °C',
		info_preferment_wall:
			'La durata reale si ricava dal carico di riferimento — alla temperatura del preimpasto se impostata, altrimenti a temperatura ambiente — ed è limitata a [8 h, 24 h]:',
		info_preferment_yeast:
			'Per le ricette con lievito (fresco o secco), tutto il lievito va nei preimpasti — suddiviso in proporzione alle loro quote di farina, niente lievito il giorno della cottura. La biga si impasta soda al 50% di idratazione, il poolish colabile al 100% — entrambi attingono alla farina e all’acqua già previste dalla ricetta. Il lievito madre ignora biga/poolish (il madre è già di per sé un preimpasto).',
		info_switch_title: 'Passaggio frigo ↔ ambiente',
		info_switch_body:
			'Dopo aver riservato il preimpasto più lungo, una finestra rimanente di 16 h o più attiva una puntata in frigo alla temperatura del frigo impostata, molto più lenta delle fasi a temperatura ambiente (4 °C ≈ 3,5× più lenta di 22 °C). Finestre più corte restano a temperatura ambiente. Con «Senza frigorifero» non c’è passaggio: tutta la finestra resta a temperatura ambiente, per quanto lunga, e la temperatura del frigo e l’appretto in frigorifero non vengono usati.',
		info_budget_title: 'Come si divide la finestra',
		info_budget_body:
			'Il lavoro manuale fisso si toglie subito: 15 min di preparazione + 15 min di impasto (20 con la planetaria, 25 a mano) + 15 min di staglio, più 60 min di riposo e, in modalità frigo, l’appretto fisso di 4 h. In modalità ambiente un terzo del budget rimanente va all’appretto (al massimo 90 min) e il resto alla puntata. In modalità frigo tutto il resto va alla fase in frigo, limitata a 48 h. Se nemmeno così ci sta, si accorcia prima la fase in frigo, poi i preimpasti — il primo passo non cade mai prima dell’ora di inizio. Con l’appretto a freddo la stessa fase si sposta semplicemente dall’altra parte dello staglio: in frigorifero maturano i panetti invece dell’impasto.',
		info_autolyse_title: 'Riposo di autolisi',
		info_autolyse_body:
			'Senza preimpasto il programma inserisce un riposo di 30 min di sola farina e acqua tra la preparazione e l’impasto (una biga o un poolish fa già riposare la farina, quindi lì si salta). Poiché non c’è ancora lievito, il riposo non è una fase di fermentazione: viene sottratto dal budget di fermentazione come il lavoro manuale fisso, così il lievito calcolato sale di pochissimo per mantenere la stessa fermentazione totale. Gli esperti possono disattivarlo; nella vista semplice resta attivo.',
		info_water_title: 'Temperatura dell’acqua d’impasto',
		info_water_body:
			"La regola della temperatura desiderata dell'impasto punta a 23 °C dopo l'impastamento, con la farina considerata a temperatura ambiente. L'attrito è il calore aggiunto dall'impastare: circa 24 °C con la spirale, circa 18 °C con la planetaria, circa 5 °C a mano. Il consiglio è limitato a [4, 35] °C:",
		info_mass_title: 'Bilancio di massa',
		info_mass_body:
			'Percentuali del fornaio con farina = 100%. La farina si ricava dalla massa totale:',
		info_mass_caption_fresh: 'Lievito fresco — massa nuova aggiunta al totale:',
		info_mass_caption_sourdough:
			'Lievito madre — è solo farina + acqua dal totale esistente, divise secondo la sua idratazione (farina = massa ÷ (1 + idratazione/100), il resto acqua):',
		info_round_title: 'Numeri tondi',
		info_round_body:
			'Il pulsante di arrotondamento sposta il peso del panetto a passi di 0,1 g finché la farina non cade su un multiplo di 100 g — 50 g per quantità sotto i 400 g di farina, così gli impasti piccoli mantengono un panetto sensato. Il peso del panetto resta entro il suo intervallo di 100–600 g, quindi proprio a quei limiti la farina può restare non tonda.',
		info_fit_title: 'La valutazione a stelle',
		info_fit_body:
			'Parte da 100 punti; una stella ogni 20. I punti calano quando il programma si è dovuto piegare (fase in frigo o preimpasto fuori dalla durata naturale, un passo bloccato nella fascia notturna, una finestra non fattibile) e quando gli input escono dalle loro bande: sale 2,2–3,75% e panetti 200–280 g secondo il disciplinare AVPN, e secondo la pratica napoletana contemporanea idratazione 60–80%, ambiente 14–30 °C, frigo 2–8 °C, lievito risolto 0,05–1,5% in termini di lievito fresco (secco e lievito madre vengono prima convertiti; gli avvisi sul lievito scattano sulla stessa banda) — e quando la finestra esce da ciò che la farina scelta tollera. Ogni detrazione ha un tetto, quindi un singolo input estremo non può azzerare la valutazione.',
		info_defaults_title: 'Valori predefiniti e limiti',
		info_defaults_body:
			'Una visita nuova parte da 6 panetti da 280 g, 70 % di idratazione, 3 % di sale, niente olio né zucchero, lievito fresco, impastatrice a spirale, Caputo Pizzeria (W 265), riposo di autolisi, 22 °C in cucina e 4 °C in frigo (usato da una finestra di 16 h in su), cottura domani alle 19:00. Se cambi una voce, le altre restano. Ogni numero viene inoltre riportato dentro una banda, in silenzio, da qualunque parte arrivi — digitato nel modulo o scritto a mano in un link: 1–100 pizze, panetti 100–600 g, idratazione 50–90 %, sale 0–5 %, olio 0–15 %, zucchero 0–5 %, idratazione del lievito madre 40–150 %, ambiente 10–35 °C, frigo 0–12 °C, prefermento 4–35 °C, W 150–400, e ogni prefermento 5–80 % della farina, 80 % in tutto. Un campo svuotato vale il minimo della banda invece di avvelenare il calcolo. Nulla che questa app abbia mai scritto cade fuori da queste bande, quindi il limite non cambia mai il senso di un vecchio link.',
		info_avpn_title: 'Knead Time e il disciplinare AVPN',
		info_avpn_body:
			'La valutazione a stelle prende le bande del sale e del peso dei panetti dal disciplinare AVPN (2024); le altre descrivono la pratica napoletana contemporanea e se ne discostano di proposito. Per litro d’acqua il disciplinare prevede un impasto diretto con 1,6–1,8 kg di farina (idratazione 55,6–62,5 %), 40–60 g di sale (2,2–3,75 %), 0,1–3 g di lievito di birra fresco (secco in rapporto 1:3, lievito madre sotto il 10 % della farina), niente grassi né zuccheri, panetti da 200–280 g e 12–24 h di fermentazione complessiva, a temperatura ambiente o in celle a 18–20 °C. Knead Time accetta anche impasti più idratati (60–80 %, predefinito 70 %), offre biga, poolish e un riposo di autolisi, e da una finestra di 16 h in su manda l’impasto in frigo — salvo con «Senza frigorifero»: allora un impasto AVPN di 24 h resta sul banco e a 18–20 °C richiede 1,2–1,7 g di lievito fresco per litro. Un impasto AVPN ottiene comunque un buon punteggio: il 55,6 % di idratazione costa 4 punti, non una stella. Un impasto AVPN di 12 h a 18–20 °C richiede 2,6–3,4 g di lievito fresco per litro, quindi l’angolo più freddo supera di poco il tetto di 3 g; un impasto a lievito madre della stessa durata ne richiede il 16–19 %, oltre il 10 %. Gli avvisi sul lievito giudicano una banda molto più ampia, 0,05–1,5 %. Il lievito secco istantaneo si converte all’1:3 del disciplinare, quello secco attivo all’1:2,5 — una distinzione che il disciplinare non fa. Nulla qui verifica la conformità di una ricetta al disciplinare AVPN.',
		info_night_title: 'Protezione fascia notturna',
		info_night_body:
			'Nessun passo attivo tra le 22:00 e le 08:00. La puntata in frigo può solo accorciarsi (mai allungarsi — il primo passo deve restare all’ora di inizio o dopo) finché impasto e staglio non cadono nelle ore di veglia; se nessuna durata funziona, il programma mantiene i tempi naturali e avvisa invece.',
		info_flour_title: 'Forza della farina (W)',
		info_flour_body:
			'La W è l’energia di deformazione dell’alveografo Chopin — quanto lavoro regge il glutine prima di strapparsi. NON indica quanta acqua assorbe la farina: quella è una misura separata al farinografo, determinata da proteine, amido danneggiato e pentosani. Perciò qui la W non tocca né l’idratazione, né le masse degli ingredienti, né il calcolo del lievito. Quello che predice è la tolleranza alla lievitazione. Knead Time interpola una finestra ideale fra tre punti di riferimento — W 180: 2–4 h a temperatura ambiente / 6–12 h in frigo; W 265: 4–10 h / 16–40 h; W 310: 6–18 h / 24–72 h — in ore logaritmiche, perché la tolleranza cresce in modo geometrico con la W, e ai bordi limita invece di estrapolare. I limiti superiori sono calibrati sulle durate di lievitazione dichiarate dalle farine preimpostate; quello inferiore è volutamente generoso, perché usare una farina forte per una lievitazione breve spreca la farina ma non rovina l’impasto. Ogni banda è ritagliata sul proprio regime (sopra le 16 h l’app passa al freddo, mai senza frigorifero), quindi una farina debole non offre alcuna zona in frigo. Sono ore dopo l’impasto finale — i mulini indicano le loro finestre per un impasto diretto, che inizia a fermentare all’impasto. Con biga o poolish, le ore di maturazione del prefermento non contano contro la banda: la farina che contiene è la sua quota, e la pratica italiana indica le due fasi separatamente («biga 16 h, poi 6 h»). Perciò sul cursore la banda si sposta in avanti della durata del prefermento, la scheda mostra entrambe le cifre, e la farina del prefermento non viene giudicata, perché l’app non chiede quale si usa. Una finestra fuori banda genera un avviso e costa 1,5 punti all’ora, con un tetto di 12. Una farina più forte del punto di riferimento più alto ne condivide la banda: senza una durata di lievitazione pubblicata su cui ancorarsi, preferiamo limitare piuttosto che inventare una tolleranza più lunga. Quando cambi l’orario di cottura o la farina, la finestra viene riscelta: la più lunga che sta prima della cottura e resta dentro questa banda, arrotondata per difetto all’ora. Quel valore ottiene una posizione propria sul cursore, segnata dal basso, così puoi sempre tornarci. Se la banda di una farina si chiude prima della finestra più breve del cursore, ottieni quella più breve. Il cursore stesso si muove tra le finestre che la pratica napoletana usa davvero — 6, 8, 12, 16, 18, 24, 36, 48 e 72 ore — più una posizione a 80 h che non è un tempo canonico ma il tetto di questo calendario: la fase in frigo ha un limite, quindi circa 78 h è la finestra più lunga che perfino un prefermento massimo può riempire.',
		info_flour_avpn:
			'Il · AVPN dopo il nome di una farina indica che il suo molino è iscritto all’albo dei fornitori approvati dell’Associazione Verace Pizza Napoletana — l’associazione che custodisce il disciplinare della Vera Pizza Napoletana — così come lo riporta l’albo stesso (verificato a ottobre 2026). Contrassegna il molino, non certifica quella singola farina, e non cambia alcun calcolo: né la fascia, né la finestra, né un grammo.',
		pizzaCount: 'Pizze',
		ballWeight: 'Panetto (g)',
		ballWeight_round: 'Arrotonda',
		ballWeight_round_help: 'Aggiusta il peso del panetto perché farina e acqua siano tondi.',
		hydration: 'Idratazione (%)',
		hydration_help: 'Acqua in percentuale sulla farina.',
		salt: 'Sale (% sulla farina)',
		saltAdjustment_toggle: 'Regola la dose di lievito in base al sale (sperimentale)',
		saltAdjustment_help:
			'Il sale rallenta la lievitazione, quindi con meno sale serve meno lievito. Al 3% di sale la dose non cambia. Gli orari restano gli stessi.',
		saltAdjustment_inactive:
			'Correzione in base al sale sospesa. Servono almeno 3 ore dall’inizio alla cottura, tutte a temperatura ambiente, con lievito di birra fresco o secco e senza preimpasto, olio o zucchero.',
		saltAdjustment_active: 'Correzione sperimentale in base al sale: {amount} di lievito.',
		saltAdjustment_capped:
			'La correzione si ferma al {limit}; la ricetta mantiene la percentuale di sale che hai scelto.',
		oil: 'Olio (% sulla farina)',
		oil_help: 'Olio di oliva o simile. 0 % per una napoletana; 2–5 % per impasti arricchiti.',
		sugar: 'Zucchero (% sulla farina)',
		sugar_help:
			'Zucchero o malto diastatico. 0 % per una napoletana; ~1–2 % aiutano la doratura in forni meno caldi.',
		yeastType: 'Lievito',
		yeast_fresh: 'Lievito di birra fresco',
		yeast_instant: 'Lievito secco istantaneo',
		yeast_active_dry: 'Lievito secco attivo',
		yeast_active_dry_help:
			"Sciogliere il lievito secco attivo in un po' dell'acqua della ricetta per 5–10 minuti prima di impastare.",
		yeast_sourdough: 'Lievito madre',
		starterHydration: 'Idratazione lievito madre (%)',
		starterHydration_help: '100% significa stessa quantità di farina e acqua.',
		roomTemp: 'Temperatura ambiente (°C)',
		roomTemp_help: 'In cucine più calde la lievitazione corre — è ciò che guida il calcolo.',
		fridgeTemp: 'Temperatura del frigo (°C)',
		fridgeTemp_help: 'Usata solo durante la puntata in frigo. I frigo domestici stanno tra 2–7 °C.',
		flour: 'Farina',
		flour_help: 'La forza (W) determina quanto a lungo l’impasto regge la lievitazione.',
		flour_band_weak: 'Troppo debole per lunghe lievitazioni',
		flour_band_sameDay: 'In giornata — fino a 12 h',
		flour_band_day24: 'Circa 24 h',
		flour_band_day48: 'Circa 48 h',
		flour_band_day72: 'Lunga — da 48 a 72 h',
		flour_band_veryStrong: 'Molto forte — per biga e tagli',
		'flour_supermarket-00': 'Farina 00 da supermercato',
		'flour_caputo-doppio-zero': 'Caputo Doppio Zero tipo 00',
		'flour_5stagioni-napoletana': 'Le 5 Stagioni Pizza Napoletana',
		'flour_caputo-pizzeria': 'Caputo Pizzeria',
		'flour_polselli-classica': 'Polselli Classica',
		'flour_caputo-nuvola': 'Caputo Nuvola tipo 0',
		'flour_caputo-saccorosso': 'Caputo Saccorosso',
		'flour_dallagiovanna-classica-oro': 'Dallagiovanna Classica Oro',
		'flour_dallagiovanna-napoletana': 'Dallagiovanna La Napoletana',
		'flour_caputo-cuoco': 'Caputo Cuoco (Chef)',
		'flour_caputo-nuvola-super': 'Caputo Nuvola Super tipo 0',
		'flour_dallagiovanna-uniqua-blu': 'Dallagiovanna Uniqua Blu tipo 1',
		flour_custom: 'Forza personalizzata',
		flour_none: 'Non specificata',
		flour_option: '{name} (W {w})',
		flour_option_avpn: '{name} (W {w}) · AVPN',
		flourW: 'Forza della farina (W)',
		flourW_help:
			'Valore alveografico riportato sulla confezione. Una W più alta regge una lievitazione più lunga.',
		mixingMethod: 'Impasto',
		mixingMethod_help:
			"Un'impastatrice a spirale impasta nel modo più efficiente; una planetaria richiede più tempo; a mano serve ancora di più e l'impasto si scalda meno — il passaggio di impasto e la temperatura dell'acqua consigliata si adattano.",
		mixing_spiral: 'Impastatrice a spirale',
		mixing_stand: 'Planetaria',
		mixing_hand: 'A mano',
		preFerment: 'Preimpasto',
		preFerment_biga: 'Biga (asciutta, ~50% idratazione)',
		preFerment_poolish: 'Poolish (liquido, 100% idratazione)',
		preFermentFlour_biga: 'Farina nella biga (% del totale)',
		preFermentFlour_poolish: 'Farina nel poolish (% del totale)',
		preFerment_sum_help:
			'Insieme i due preimpasti possono contenere al massimo l’80% della farina.',
		preFermentTemp: 'Temperatura del preimpasto (°C)',
		preFermentTemp_toggle: 'Matura in un luogo più fresco (cantina, cantinetta per il vino)',
		preFermentTemp_help:
			'Dove riposa la biga o il poolish durante la maturazione. Luoghi più freschi allungano la maturazione — il programma e le quantità di lievito ne tengono conto.',
		noFridge_toggle: 'Senza frigorifero (AVPN)',
		noFridge_help:
			'Tutta la lievitazione a temperatura ambiente, come nel disciplinare AVPN: 12–24 h sul banco o in cella a 18–20 °C. Senza questa opzione, da una finestra di 16 h in su l’impasto va in frigorifero.',
		noFridge_none: 'Non usato',
		ballProof_toggle: 'Appretto dei panetti in frigorifero',
		ballProof_help:
			'Staglio prima della fase a freddo: i panetti maturano in frigorifero e si acclimatano sul banco prima della cottura. Vale solo quando il programma prevede una fase a freddo.',
		autolyse_toggle: 'Riposo di autolisi prima dell’impasto',
		autolyse_help:
			'Far riposare farina e acqua per 30 min prima di aggiungere sale e lievito — meno lavoro, impasto più estensibile. Solo senza preimpasto.',
		mode_help:
			'La vista semplice prepara panetti da 280 g e usa valori predefiniti collaudati per tutto il resto: 70% di idratazione, 3% di sale, lievito di birra fresco.'
	},
	mode: {
		cold: 'Maturazione in frigo',
		room: 'Maturazione a temperatura ambiente',
		cold_blurb: 'Lunga fase in frigorifero — il sapore matura lentamente.',
		room_blurb: 'Tutto a temperatura ambiente.'
	},
	steps: {
		preferment_mix_biga: 'Preparare la biga',
		preferment_mix_poolish: 'Preparare il poolish',
		preferment_temp_note:
			'Questo matura a {temp} °C invece che a temperatura ambiente — il programma ne tiene già conto.',
		preferment_mix_desc_biga:
			'Mescolare farina, acqua e lievito appena fino a sbriciolare — non impastare, la biga deve restare grumosa. Coprire e far maturare a temperatura ambiente.',
		preferment_mix_desc_poolish:
			'Sbattere farina, acqua e lievito in una ciotola fino ad amalgamare. Coprire e far maturare a temperatura ambiente.',
		prep: 'Pesare e preparare',
		prep_desc: 'Pesare ogni quantità indicata sotto — la bilancia batte sempre i misurini.',
		prep_desc_with_preferment:
			'Pesare la farina, l’acqua e il sale rimanenti — tutto il lievito è già nel preimpasto.',
		prep_desc_autolyse:
			'Pesare la farina e l’acqua (circa {water_temp} °C — raffreddarla con cubetti di ghiaccio se la cucina è calda) e mescolarle in una massa grezza e grumosa senza farina asciutta. Ancora niente impasto: tutto il resto si aggiunge al momento di impastare.',
		prep_reserve_water:
			'Prima di mescolare, mettere da parte due cucchiai (circa 30 g) dell’acqua pesata — servirà più tardi per sciogliere il lievito.',
		autolyse: 'Autolisi (riposo)',
		autolyse_desc:
			'Coprire la ciotola e lasciar riposare farina e acqua. La farina si idrata completamente e il glutine inizia a formarsi da solo, così l’impasto richiede meno lavoro e si stende più facilmente in seguito.',
		mix: 'Impastare',
		mix_desc:
			'Sciogliere il sale nell’acqua (circa {water_temp} °C — raffreddarla con cubetti di ghiaccio se la cucina è calda), incorporare circa un decimo della farina, poi aggiungere il lievito e il resto della farina.',
		mix_desc_with_biga:
			'Spezzettare la biga matura in piccoli pezzi, aggiungere la farina e l’acqua (circa {water_temp} °C — raffreddare con cubetti di ghiaccio se serve) e amalgamare fino a ottenere un impasto coeso, poi spargere il sale e lavorarlo finché non si sentono più granelli.',
		mix_desc_with_poolish:
			'Versare il poolish maturo sulla farina, aggiungere l’acqua (circa {water_temp} °C — raffreddare con cubetti di ghiaccio se serve) con il sale già sciolto dentro, e amalgamare il tutto.',
		mix_desc_with_both:
			'Spezzettare la biga matura in piccoli pezzi e versare il poolish sulla farina, aggiungere l’acqua (circa {water_temp} °C — raffreddare con cubetti di ghiaccio se serve) con il sale già sciolto dentro, e amalgamare il tutto.',
		mix_desc_autolyse:
			'Lavorarlo finché non scompare, poi spargere il sale in modo uniforme — va bene secco, l’umidità dell’impasto lo scioglie — e lavorarlo finché non si sentono più granelli.',
		mix_add_fresh:
			'Sbriciolare il lievito fresco nell’acqua messa da parte, scioglierlo mescolando, poi versarlo sull’impasto riposato.',
		mix_add_instant:
			'Cospargere uniformemente il lievito secco istantaneo sull’impasto riposato — va aggiunto secco.',
		mix_add_active_dry:
			'Sciogliere il lievito secco attivo nell’acqua messa da parte, poi versarlo sull’impasto riposato.',
		mix_add_sourdough: 'Distribuire il lievito madre sull’impasto riposato.',
		mix_technique_spiral:
			"Impastare nella spirale per circa 10 minuti finché liscio ed elastico, tenendo l'impasto sotto i 24 °C.",
		mix_technique_stand:
			"Impastare nella planetaria con il gancio per circa 15 minuti, staccando l'impasto dal bordo una o due volte, finché liscio ed elastico — lavora meno efficacemente di una spirale, quindi concederle il tempo in più. Tenere l'impasto sotto i 24 °C.",
		mix_technique_hand:
			'Impastare a mano per circa 10 minuti, far riposare 5 minuti, poi impastare altri 5–10 minuti fino a impasto liscio ed elastico, mantenendolo sotto i 24 °C.',
		bulk_room: 'Puntata (ambiente)',
		bulk_room_desc: "Coprire l'impasto e farlo lievitare a temperatura ambiente.",
		bulk_cold: 'Puntata (frigo)',
		bulk_cold_desc: "Spostare l'impasto coperto in frigorifero — lievitazione lunga e lenta.",
		divide: 'Staglio',
		divide_desc: "Dividere l'impasto in {n} panetti da {weight} g e pirlarli stretti.",
		proof_cold: 'Appretto (frigorifero)',
		proof_cold_desc:
			'Mettere i panetti coperti in frigorifero. Appretto lungo e lento direttamente nella cassetta.',
		proof_cold_detail:
			'Il freddo rallenta molto i panetti: sviluppano aroma per ore senza maturare troppo — e tengono la forma meglio di un appretto a caldo. Tenerli coperti perché la superficie non si secchi.',
		preferment_mix_detail:
			"Un preimpasto è un piccolo impasto di partenza che fermenta prima dell'impasto principale. Sviluppa sapore e forza che un impasto in giornata non può raggiungere — una superficie piatta o piena di bolle dopo il riposo è esattamente l'aspetto della giusta maturazione.",
		prep_detail:
			"Pesare tutto prima di iniziare mantiene la ricetta esatta — l'impasto è chimica, e una bilancia batte sempre le stime a occhio. Tenere il sale lontano dal lievito finché non si incontrano nella ciotola.",
		autolyse_detail:
			'Questo riposo senza lavoro lascia che la farina assorba l’acqua e inizi a formare glutine da sola. Rende l’impasto più liscio, più estensibile e più veloce da lavorare — basta aspettare.',
		mix_detail:
			"L'obiettivo è un impasto liscio ed elastico, senza zone asciutte. Se all'inizio sembra appiccicoso, resistere alla tentazione di aggiungere farina — si compatta man mano che il glutine si sviluppa. La temperatura dell'acqua conta: determina la temperatura dell'impasto per tutta la fermentazione. È pronto quando un pezzetto si stende tanto sottile da lasciar passare la luce senza strapparsi.",
		bulk_room_detail:
			"Questa è la fermentazione principale: il lievito produce gas e l'impasto cresce e sviluppa sapore. Tenerlo coperto perché la superficie non si secchi. Le cucine più calde la accelerano — il programma tiene già conto della temperatura ambiente.",
		bulk_cold_detail:
			"Il frigorifero rallenta molto la fermentazione, così il sapore si sviluppa per ore senza che l'impasto lieviti troppo. Continuerà a crescere lentamente al freddo — è normale, e non serve controllarlo.",
		divide_detail:
			"Tagliare l'impasto con un tarocco e formare con ogni pezzo un panetto stretto e liscio, ripiegando i bordi verso il basso. I panetti stretti mantengono la forma e lievitano in modo uniforme. Sistemarli con la chiusura verso il basso, con spazio per crescere, e coprirli.",
		final_proof_detail:
			"I panetti si rilassano e si gonfiano un'ultima volta, così si stenderanno senza strapparsi. Sono pronti quando sembrano soffici come cuscini e una leggera pressione del dito risale lentamente.",
		ready_detail:
			"Stendere ogni panetto dal centro verso l'esterno, lasciando intatto il cornicione perché conservi la sua aria. Scaldare il forno con la pietra o la piastra d'acciaio con largo anticipo — un forno di casa impiega da 45 a 60 minuti per raggiungere la piena temperatura.",
		final_proof: 'Appretto',
		final_proof_desc:
			'Lasciare riposare i panetti a temperatura ambiente finché non risultano gonfi e rilassati.',
		ready: 'Stendere e infornare',
		ready_desc: 'Aprire il panetto, condire, in forno.'
	},
	schedule: {
		heading: 'Programma',
		verbosity_label: 'Descrizioni dei passaggi',
		verbosity_descriptive: 'Dettagliate',
		col_when: 'Quando',
		col_step: 'Passo',
		col_duration: 'Durata',
		duration_minutes: '{n} min',
		duration_hours: '{n} h',
		duration_hours_minutes: '{h} h {m} min',
		duration_range: '{low}–{high}',
		source_timing_label: 'Originale: {duration}',
		icon_active: 'Passo attivo',
		icon_passive: 'Attesa',
		window_label: 'Finestra di lievitazione',
		window_in_band: 'Entro la tolleranza di questa farina',
		window_split_biga: 'Biga {preferment}, poi {dough} di maturazione',
		window_split_poolish: 'Poolish {preferment}, poi {dough} di maturazione',
		window_out_of_band: 'Oltre la tolleranza di questa farina',
		window_no_band: 'Questa farina è troppo debole per una lievitazione in frigo.',
		window_no_flour: 'Scegli una farina per vederne la tolleranza.',
		window_overrun:
			'Questa finestra dovrebbe iniziare nel passato. La più lunga che entra ancora prima della cottura è {max}.',
		window_ideal: 'Ideale per questa farina',
		window_use_ideal: 'Usa l’ideale',
		window_limit_label: 'Limite dato dall’orario «Pronto da infornare»',
		window_start_moved:
			'Questa finestra sposta l’inizio a un altro giorno — {start}. Controlla di essere disponibile.',
		window_capped_by_bake:
			'Fino all’ora di cottura c’è spazio per {max}. Questa farina regge fino a {band} — imposta un orario più tardi per sfruttarla.',
		window_started_ago:
			'Questa finestra è iniziata {ago} fa — sposta più tardi l’orario di cottura o scegli una finestra più breve.',
		window_benefit_short:
			'Sotto le 12 ore il lievito produce soprattutto gas. Dando più tempo all’impasto entrano in gioco gli enzimi della farina: l’amido si scompone in zuccheri e la maglia glutinica si rilassa.',
		window_benefit_medium:
			'Abbastanza lungo perché gli enzimi contino davvero. L’amido diventa zucchero, che approfondisce il gusto e colora il cornicione, e il glutine si rilassa così il panetto si stende senza opporre resistenza. La lievitazione lunga scompone anche parte dei fruttani della farina: per questo molti trovano l’impasto più digeribile.',
		window_benefit_long:
			'L’estremo del gusto: la maturazione lenta sviluppa aromi che una lievitazione breve non raggiunge mai, l’impasto si lavora morbido e serve così poco lievito che nulla sa di lievito. Da qui i vantaggi si appiattiscono e il limite diventa la forza della farina — è quello che sorveglia la banda qui sopra.',
		now: 'Ora'
	},
	quality: {
		step_imperfect: 'Questo passo si discosta dal programma naturale del calcolo.',
		flag_night: 'Si svolge tra le 22:00 e le 08:00.',
		flag_cold_bulk_shifted: 'Accorciata per spostare i passi attivi fuori dalla notte.',
		flag_cold_bulk_clamped_short:
			'La finestra costringe la maturazione in frigo oltre la durata naturale.',
		flag_cold_bulk_clamped_long: 'La finestra supera il tetto di 48 h di maturazione in frigo.',
		flag_preferment_clamped_short:
			'Preimpasto al limite di 8 h; la cucina è più calda del previsto.',
		flag_preferment_clamped_long:
			'Preimpasto al limite di 24 h; la cucina è più fredda del previsto.',
		fit_heading: 'valutazione',
		fit_perfect: 'Programma e ricetta corrispondono al canone napoletano contemporaneo.',
		fit_aria: '{stars}/5 valutazione, ricetta valutata {stars} stelle su 5',
		factor_cold_bulk_shifted:
			'Maturazione in frigo accorciata di {delta} h per evitare un passo notturno.',
		factor_cold_bulk_clamped_short:
			'La finestra costringe la maturazione in frigo {delta} h oltre la durata naturale.',
		factor_cold_bulk_clamped_long:
			'La finestra richiede {delta} h in più di maturazione in frigo rispetto al tetto di 48 h.',
		factor_preferment_clamped_short:
			'Preimpasto {delta} h sotto il limite di 8 h — nella cucina calda maturerebbe prima, o la finestra lo ha accorciato.',
		factor_preferment_clamped_long:
			'Preimpasto limitato a 24 h — {delta} h più breve di quanto vorrebbe la cucina.',
		factor_night_step: 'Un passo attivo cade comunque di notte dopo lo spostamento.',
		factor_infeasible: 'La finestra è troppo breve per far lievitare l’impasto.',
		factor_hydration_off: 'L’idratazione è {delta}% fuori dal range contemporaneo 60–80%.',
		factor_salt_off: 'Il sale è {delta}% fuori dal range AVPN 2,2–3,75%.',
		factor_ball_weight_off: 'Il peso del panetto è {delta} g fuori dal range AVPN 200–280 g.',
		factor_room_temp_off:
			'La temperatura della cucina è {delta} °C fuori dal range comodo 14–30 °C.',
		factor_fridge_temp_off:
			'La temperatura del frigo è {delta} °C fuori dal range 2–8 °C per la maturazione.',
		factor_flour_window_off:
			'La finestra è {delta} h fuori dalla tolleranza di lievitazione della farina.',
		factor_yeast_extreme: 'Il lievito calcolato è fuori dal range tipico 0,05–1,5%.'
	},
	ingredients: {
		heading: 'Ingredienti',
		flour: 'Farina',
		water: 'Acqua',
		salt: 'Sale',
		oil: 'Olio',
		sugar: 'Zucchero',
		fresh_yeast: 'Lievito fresco',
		instant_yeast: 'Lievito secco istantaneo',
		active_dry_yeast: 'Lievito secco attivo',
		sourdough_starter: 'Lievito madre',
		fresh_yeast_inline: 'lievito fresco',
		sourdough_starter_inline: 'lievito madre',
		total: 'Impasto totale',
		scale_hint:
			'Per dosi così piccole usa una bilancia di precisione da 0,01 g oppure pesa dieci volte la dose e usane un decimo.',
		preFerment_heading_biga: 'Biga (preimpasto)',
		preFerment_heading_poolish: 'Poolish (preimpasto)',
		preFerment_help: 'Da preparare il giorno prima e lasciar maturare a temperatura ambiente.',
		mainDough_heading: 'Impasto principale',
		mainDough_help: 'Da impastare il giorno della cottura insieme al preimpasto maturo.',
		totals_heading: 'Totale'
	},
	myRecipes: {
		heading: 'Le mie ricette',
		intro: 'Salvate su questo dispositivo — nulla lascia il tuo browser.',
		empty: 'Ancora niente di salvato — usa "Salva ricetta" nel menu del programma.',
		open_link: 'Apri',
		delete_label: 'Elimina'
	},
	actions: {
		menu: 'Azioni',
		download_ics: 'Scarica .ics',
		print: 'Stampa / Salva PDF',
		share: 'Copia link',
		copied: 'Copiato!',
		copy_failed: 'Copia non riuscita — il link è nella barra degli indirizzi.',
		share_help: 'La ricetta vive nella URL — chi ha il link ottiene lo stesso impasto.',
		save_recipe: 'Salva ricetta',
		save_recipe_prompt: 'Nome per questa ricetta:',
		save_confirm: 'Salva',
		cancel: 'Annulla'
	},
	print: {
		recipe_heading: 'Ricetta',
		scan_to_open: 'Scansiona per aprire la ricetta'
	},
	reminders: {
		menu_item: 'Ricordamelo su questo dispositivo…',
		button: 'Ricordamelo',
		button_help:
			'Ricevi su questo dispositivo una notifica per ogni passaggio manuale, alla sua ora.',
		dialog_heading: 'Promemoria dei passaggi su questo dispositivo',
		dialog_intro:
			'Una notifica per ogni passaggio manuale, alla sua ora, anche con l’app chiusa. Su iPhone serve l’app nella schermata Home.',
		privacy:
			'I titoli e gli orari dei tuoi passaggi vanno a kneadtime.k8s.wlkr.ch, l’unico server di Knead Time, e vengono cancellati un giorno dopo la cottura o quando disattivi i promemoria.',
		needs_install:
			'Aggiungi Knead Time alla schermata Home dal foglio di condivisione di Safari e aprila da lì — una scheda di Safari non può ricevere notifiche.',
		unsupported: 'Questo browser non può ricevere notifiche push.',
		denied: 'Le notifiche di Knead Time sono bloccate nelle impostazioni di questo browser.',
		none_ahead:
			'Ogni passaggio di questo programma è già alle tue spalle — non c’è più nulla da ricordare.',
		count_one: 'Un promemoria: {title}, {when}.',
		count_many: '{n} promemoria, il primo per {title}, {when}.',
		set: 'Imposta promemoria',
		update: 'Aggiorna promemoria',
		working: 'Configurazione in corso…',
		done: 'Promemoria impostati. Una notifica di prova è in arrivo.',
		done_no_receipt: 'Promemoria impostati.',
		off: 'Disattiva',
		off_done: 'Promemoria disattivati.',
		lost: 'Questo browser ha perso la sua iscrizione — succede quando l’icona viene rimossa dalla schermata Home — quindi nessun promemoria è impostato.',
		close: 'Chiudi',
		error: 'Impossibile impostare i promemoria',
		error_reason: '{error}: {reason}',
		error_permission: 'il permesso non è stato concesso',
		stale:
			'I promemoria su questo dispositivo si riferiscono a una versione precedente di questo programma.',
		receipt_title: 'Promemoria impostati',
		guide: 'Come funzionano i promemoria'
	},
	reset: {
		group: 'Questo dispositivo',
		menu_item: 'Reimposta questo dispositivo…',
		heading: 'Reimposta questo dispositivo',
		intro:
			'Knead Time dimentica ciò che ricorda su questo dispositivo e ricomincia dalla prima domanda.',
		goes: 'Viene dimenticato:',
		item_recipe: 'la ricetta su cui stavi lavorando',
		item_reminders:
			'i promemoria dei passaggi — al server dei promemoria viene chiesto di cancellare il piano di questo dispositivo',
		item_view: 'semplice o tutte le opzioni',
		item_verbosity: 'passaggi brevi o dettagliati',
		item_theme: 'il tema',
		item_language: 'la lingua',
		kept: 'Le tue ricette salvate restano.',
		permission:
			'Il permesso del browser di mostrare notifiche resta com’è: una pagina non può revocarlo. Puoi cambiarlo nelle impostazioni del browser.',
		confirm: 'Reimposta',
		working: 'Reimpostazione…'
	},
	warnings: {
		severity_danger: 'Attenzione',
		severity_info: 'Nota',
		stamp_too_short: 'Troppo breve',
		stamp_night_step: 'Passo notturno',
		stamp_flour_window_long: 'Farina oltre il limite',
		stamp_flour_window_short: 'Farina sottoutilizzata',
		stamp_too_cold: 'Cucina fresca',
		stamp_too_warm: 'Cucina calda',
		fix_ready_by: 'Cambia l’orario di cottura',
		fix_window: 'Cambia la finestra',
		fix_room_temp: 'Cambia la temperatura ambiente',
		too_short:
			'Tempo insufficiente. Scegli un orario più tardi o accetta un impasto poco lievitato.',
		too_cold: 'La cucina è fresca — la lievitazione sarà pigra.',
		too_warm: 'La cucina è calda — attenzione alla sovramaturazione.',
		yeast_tiny: 'Pochissimo lievito — usa una bilancia di precisione (0,01 g).',
		yeast_large: 'Quantità di lievito alta — ricontrolla i dati.',
		flour_window_long:
			'Più lunga di quanto regga questa farina — il glutine può cedere prima della cottura.',
		flour_window_short: 'Più breve di quanto serva a questa farina — ne basterebbe una più debole.',
		night_step:
			"Un passaggio cade ancora tra le 22:00 e le 08:00. Sposta l'ora di cottura perché tutte le azioni siano di giorno."
	},
	community: {
		heading: 'Ricette della community',
		intro: 'Share-URL condivisi da altri pizzaioli. Clicca una riga per caricare la ricetta.',
		empty: 'Nessuna ricetta ancora — sii il primo a contribuire.',
		contribute: {
			before_md: 'Aggiungi la tua modificando ',
			md: 'community.md',
			between: ' e aprendo una ',
			pr: 'pull request',
			after: '.'
		},
		col_name: 'Pizzaiolo',
		col_date: 'Aggiunta',
		col_pizzas: 'Pizze',
		col_ball: 'Panetto',
		col_hydration: 'Idratazione',
		col_salt: 'Sale',
		col_yeast: 'Lievito',
		col_temp: 'Stanza',
		col_fridge: 'Frigo',
		col_preFerment: 'Pre-impasto',
		col_open: 'Ricetta',
		open_link: 'Apri',
		details_label: 'Dettagli'
	},
	pizzerias: {
		heading: 'Ricette di 50 Top Pizza',
		intro:
			"Ricette dell'impasto dalla guida 50 Top Pizza, codificate per Knead Time. Apri una ricetta e regola l'orario di cottura.",
		empty: 'Nessuna pizzeria ancora.',
		contribute: {
			before_md: 'Conosci la ricetta pubblicata di un pizzaiolo? Aggiungila a ',
			md: 'pizzerias.md',
			between: ' e apri una ',
			pr: 'pull request',
			after: '.'
		},
		col_pizzeria: 'Pizzeria',
		col_location: 'Località',
		place: '{city}, {country}',
		col_rankings: 'Classifiche',
		col_pizzas: 'Pizze',
		col_ball: 'Panetto',
		col_hydration: 'Idratazione',
		col_salt: 'Sale',
		col_oil: 'Olio',
		col_sugar: 'Zucchero',
		col_yeast: 'Lievito',
		col_temp: 'Stanza',
		col_fridge: 'Frigo',
		col_preFerment: 'Pre-impasto',
		col_open: 'Ricetta',
		col_source: 'Fonte',
		open_link: 'Apri',
		source_link: 'Fonte',
		details_label: 'Dettagli',
		list_italy: 'IT',
		list_world: 'Mondo'
	},
	footer: {
		about: 'Calcolatore per impasto di pizza napoletana ancorato al tempo.',
		source: 'Codice sorgente',
		docs: 'Documentazione',
		support: 'Supporto',
		license: '© {year} Jan Welker · Concesso in licenza con Apache 2.0'
	},
	nav: {
		plan: 'Il tuo programma',
		library: 'Ricette',
		adjust: 'Modifica ricetta',
		menu: 'Menu',
		back: 'Indietro',
		next: 'Avanti',
		see_plan: 'Vedi il programma',
		skip: 'Vai direttamente al programma',
		restart: 'Guidami',
		progress: 'Domanda {n} di {total}',
		questions: 'Domande'
	},
	ask: {
		when_question: 'Quando si mangia?',
		when_lede:
			'Ogni passo si calcola a ritroso da questo momento, quindi è l’unica cosa che vale davvero la pena azzeccare.',
		pizzas_question: 'Quante pizze?',
		pizzas_lede: 'Un panetto a testa. Quanto pesano lo puoi cambiare dopo.',
		flour_question: 'Che farina hai in dispensa?',
		flour_lede: 'La forza decide quanto a lungo l’impasto può lievitare prima che il glutine ceda.',
		window_question: 'Quanto deve lievitare?',
		window_lede:
			'Più lunga, più buona — fino a dove arriva la tua farina. Il tratto verde è dove questa farina si trova bene.',
		method_question: 'Come lo impasti?',
		method_lede:
			'Questo stabilisce quanto dura l’impastamento e quanto fredda deve essere l’acqua.',
		running_heading: 'Il tuo programma finora',
		running_start: 'Inizi',
		running_ferment: 'Lievita',
		running_flour: 'Farina',
		running_steps: '{n} passi',
		fewer: 'Una in meno',
		more: 'Una in più'
	},
	plan: {
		heading: 'Il tuo programma',
		ready_label: 'Pronto da infornare',
		batch: '{n} pizze da {weight} g',
		edit_hint: 'Ogni valore sottolineato si può modificare.',
		more_options: 'Altre opzioni…',
		more_options_label: 'Impasto, lievito, temperature'
	},
	adjust: {
		heading: 'Modifica la ricetta',
		live: 'Come sta ora',
		view_simple: 'Semplice',
		view_all: 'Tutte le opzioni',
		group_when: 'Quando',
		group_batch: 'Quantità',
		group_dough: 'Impasto',
		group_leaven: 'Cosa lo fa lievitare',
		group_proof: 'Dove lievita',
		done: 'Fatto'
	},
	library: {
		heading: 'Parti da una ricetta',
		intro: 'Aprine una e diventa tua: cambia quello che vuoi e il programma si adatta.',
		back: 'Torna al tuo programma'
	}
};

const fr: Messages = {
	app: {
		title: 'Knead Time',
		tagline: 'Quand voulez-vous cuire ? Tout se calcule à rebours à partir de là.',
		langLabel: 'Langue',
		themeLabel: 'Thème',
		theme_auto: 'Thème du système',
		theme_light: 'Thème clair',
		theme_dark: 'Thème sombre'
	},
	form: {
		heading: 'Votre recette',
		section_when: 'Quand',
		section_recipe: 'Recette',
		startAt: 'Heure de départ',
		startAt_clamped:
			'Une heure de début après la cuisson n’a pas de sens — elle a été ramenée à l’heure de cuisson. Choisis un début plus tôt ou une cuisson plus tard.',
		startAt_help:
			'Le moment le plus tôt où vous êtes disponible. Les étapes se répartissent entre ce moment et la cuisson.',
		startAt_now: 'Maintenant',
		readyBy: 'Prêt à enfourner',
		readyBy_help: 'Le moment où la première pizza entre au four.',
		field_date: 'Date',
		field_time: 'Heure',
		info_heading: 'Mode geek : les maths derrière le programme',
		info_intro:
			"Fermentation modélisée comme un processus cinétique ; le programme se déroule à rebours depuis l'heure de cuisson.",
		info_q10_title: 'Q10 = 2 — la vitesse double par +10 °C',
		info_q10_caption: 'Facteur de température (référence 22 °C) :',
		info_units_title: 'Unités de fermentation',
		info_units_body:
			'Chaque phase apporte heures × f(T) « heures-équivalentes à 22 °C ». La somme doit atteindre une cible :',
		info_units_fresh: 'Levure fraîche : 1,6 unités (≈ 0,2% × 8 h à 22 °C)',
		info_units_sourdough: 'Levain : 160 unités (~100× moins actif par gramme)',
		info_units_solve:
			"Le pourcentage de levure résout la cible. Les phases communes (pointage, apprêt) ont w = 1 ; la phase d'un pré-ferment ne compte que pour la fraction de levure qu'elle porte — sa part de la farine préfermentée :",
		info_units_carriers:
			'Le calcul se fait en équivalent levure fraîche ; le type choisi est converti en masse à la fin : sèche instantanée ≈ un tiers, sèche active ≈ 0,4×, levain ≈ 100× de la quantité de levure fraîche.',
		info_salt_title: 'L’effet du sel sur la dose de levure',
		info_salt_body:
			'Cet ajustement expérimental est désactivé par défaut. Il s’appuie sur la formule de Japi pour estimer la dose de levure en fonction de la concentration en sel de l’eau. Il s’applique uniquement aux pâtes à la levure fraîche ou sèche, sans pré-ferment, huile ni sucre. Comptez au moins 3 h du début à l’enfournement, le tout à température ambiante. L’hydratation (H) et la teneur en sel (S) s’expriment en pourcentage du poids de la farine. Seul le calcul de R limite S à une valeur comprise entre 2 et 3,5 %. À 3 % de sel, R vaut 1 quelle que soit l’hydratation. Avant de déterminer le poids des ingrédients, Knead Time multiplie une seule fois par R le pourcentage de levure déjà calculé. Les horaires restent les mêmes.',
		info_preferment_title: 'Pré-ferment comme phase de fermentation',
		info_preferment_body:
			"La biga et le poolish ne sont pas décoratifs — chacun ajoute sa propre phase à la somme d'heures-équivalentes, donc le pourcentage de levure baisse en conséquence. Activés ensemble, ils mûrissent en parallèle et se terminent tous deux à la préparation ; chaque phase est pondérée par sa part de farine. Charges de référence à 22 °C :",
		info_preferment_biga: 'Biga : 14 h-équivalent à 22 °C',
		info_preferment_poolish: 'Poolish : 12 h-équivalent à 22 °C',
		info_preferment_wall:
			'La durée réelle se déduit de la charge de référence — à la température du pré-ferment si vous en définissez une, sinon à température ambiante — et est bornée à [8 h, 24 h] :',
		info_preferment_yeast:
			"Pour les recettes avec levure (fraîche ou sèche), toute la levure va dans les pré-ferments — répartie au prorata de leur part de farine, aucune le jour de la cuisson. Une biga se mélange ferme à 50% d'hydratation, un poolish coulant à 100% — tous deux puisés dans le budget de farine et d'eau existant de la recette. Le levain ignore biga/poolish (le levain est lui-même un pré-ferment).",
		info_switch_title: 'Bascule frigo ↔ ambiante',
		info_switch_body:
			"Après réservation du pré-ferment le plus long, une fenêtre restante de 16 h ou plus active une phase au frigo à la température de frigo choisie, bien plus lente que les phases à température ambiante (4 °C ≈ 3,5× plus lent qu'à 22 °C). Les fenêtres plus courtes restent à température ambiante. Avec « Sans réfrigérateur », il n’y a pas de bascule : toute la fenêtre reste à température ambiante, quelle que soit sa durée, et la température du frigo et l’apprêt au réfrigérateur ne servent pas.",
		info_budget_title: 'Comment la fenêtre se répartit',
		info_budget_body:
			"Le travail manuel fixe est retiré d'emblée : 15 min de préparation + 15 min de pétrissage (20 au robot pâtissier, 25 à la main) + 15 min de division, plus 60 min de repos et, en mode frigo, l'apprêt fixe de 4 h. En mode ambiant, un tiers du budget restant va à l'apprêt (plafonné à 90 min) et le reste au pointage. En mode frigo, tout le reste part dans la phase au frigo, plafonnée à 48 h. Si même cela ne rentre pas, la phase au frigo raccourcit d'abord, puis les pré-ferments — la première étape ne tombe jamais avant votre heure de départ. Avec un apprêt à froid, la même phase froide passe simplement de l'autre côté de la division : ce sont les pâtons qui mûrissent au réfrigérateur, et non la masse.",
		info_autolyse_title: 'Repos d’autolyse',
		info_autolyse_body:
			"Sans pré-ferment, le programme insère un repos de 30 min de farine et d'eau entre la préparation et le pétrissage (une biga ou un poolish repose déjà la farine, il est donc ignoré là). Comme il n'y a pas encore de levure, ce repos n'est pas une phase de fermentation : il est prélevé sur le budget de fermentation comme le travail manuel fixe, si bien que la levure calculée monte très légèrement pour garder la même fermentation totale. Les experts peuvent le désactiver ; il reste actif en vue simple.",
		info_water_title: "Température de l'eau de pétrissage",
		info_water_body:
			'La règle de la température de pâte désirée vise 23 °C après pétrissage, la farine étant supposée à température ambiante. La friction est la chaleur ajoutée par le pétrissage : environ 24 °C au pétrin à spirale, environ 18 °C au robot pâtissier, environ 5 °C à la main. La recommandation est bornée à [4, 35] °C :',
		info_mass_title: 'Bilan de masse',
		info_mass_body:
			'Pourcentages du boulanger avec farine = 100%. On résout la farine à partir de la masse totale :',
		info_mass_caption_fresh: 'Levure fraîche — masse nouvelle ajoutée au budget :',
		info_mass_caption_sourdough:
			"Levain — c'est juste de la farine + eau prises sur le budget existant, réparties selon son hydratation (farine = masse ÷ (1 + hydratation/100), le reste en eau) :",
		info_round_title: 'Nombres ronds',
		info_round_body:
			"Le bouton d'arrondi ajuste le pâton par pas de 0,1 g jusqu'à ce que la farine tombe sur un multiple de 100 g — 50 g pour les quantités sous 400 g de farine, afin que les petites pâtes gardent un pâton sensé. Le pâton reste dans sa plage de 100–600 g, donc tout au bord de celle-ci la farine peut rester non ronde.",
		info_fit_title: 'La note en étoiles',
		info_fit_body:
			'Part de 100 points ; une étoile par tranche de 20. Des points sont retirés quand le programme a dû se plier (phase au frigo ou pré-ferment écartés de leur durée naturelle, une étape coincée dans la fenêtre nocturne, une fenêtre infaisable) et quand les entrées sortent de leurs bandes : sel 2,2–3,75% et pâtons 200–280 g selon le disciplinare AVPN, et selon la pratique napolitaine contemporaine hydratation 60–80%, ambiante 14–30 °C, frigo 2–8 °C, levure résolue 0,05–1,5% en équivalent levure fraîche (levure sèche et levain sont convertis au préalable ; les avertissements sur la levure se déclenchent sur cette même bande) — et quand la fenêtre sort de ce que la farine choisie tolère. Chaque déduction est plafonnée, donc une seule entrée extrême ne peut pas mettre la note à zéro.',
		info_defaults_title: 'Valeurs par défaut et limites',
		info_defaults_body:
			'Une visite neuve part de 6 pâtons de 280 g, 70 % d’hydratation, 3 % de sel, ni huile ni sucre, levure fraîche, pétrin à spirale, Caputo Pizzeria (W 265), un repos d’autolyse, 22 °C dans la cuisine et 4 °C au frigo (utilisé dès une fenêtre de 16 h), cuisson demain à 19:00. Changez-en une, les autres ne bougent pas. Chaque nombre est aussi ramené dans une plage, en silence, d’où qu’il vienne — saisi dans le formulaire ou écrit à la main dans un lien : 1–100 pizzas, pâtons 100–600 g, hydratation 50–90 %, sel 0–5 %, huile 0–15 %, sucre 0–5 %, hydratation du levain 40–150 %, ambiante 10–35 °C, frigo 0–12 °C, préferment 4–35 °C, W 150–400, et chaque préferment 5–80 % de la farine, 80 % au total. Un champ vidé vaut le minimum de la plage plutôt que d’empoisonner le calcul. Rien de ce que cette application a jamais écrit ne sort de ces plages : borner ne change donc jamais le sens d’un ancien lien.',
		info_avpn_title: 'Knead Time et le disciplinare AVPN',
		info_avpn_body:
			'La note en étoiles reprend ses bandes de sel et de poids des pâtons du disciplinare AVPN (2024) ; les autres décrivent la pratique napolitaine contemporaine et s’en écartent volontairement. Par litre d’eau, le disciplinare fixe une pâte directe de 1,6–1,8 kg de farine (hydratation 55,6–62,5 %), 40–60 g de sel (2,2–3,75 %), 0,1–3 g de levure fraîche (levure sèche au rapport 1:3, lievito madre sous 10 % de la farine), sans matière grasse ni sucre, des pâtons de 200–280 g et 12–24 h de fermentation au total, à température ambiante ou en chambre à 18–20 °C. Knead Time accepte aussi des pâtes plus hydratées (60–80 %, 70 % par défaut), propose biga, poolish et repos d’autolyse, et à partir d’une fenêtre de 16 h envoie la pâte au frigo — sauf avec « Sans réfrigérateur » : une pâte AVPN de 24 h reste alors sur le plan de travail et demande 1,2–1,7 g de levure fraîche par litre à 18–20 °C. Une pâte AVPN reste bien notée : 55,6 % d’hydratation coûtent 4 points, pas une étoile. Une pâte AVPN de 12 h à 18–20 °C demande 2,6–3,4 g de levure fraîche par litre, si bien que le coin le plus frais dépasse à peine le plafond de 3 g ; au levain, la même durée demande 16–19 % de levain, au-delà des 10 %. Les avertissements sur la levure jugent une bande bien plus large, 0,05–1,5 %. La levure sèche instantanée se convertit au 1:3 du disciplinare, la levure sèche active au 1:2,5 — une distinction que le disciplinare ne fait pas. Rien ici ne vérifie la conformité AVPN d’une recette.',
		info_night_title: 'Garde-fou fenêtre nocturne',
		info_night_body:
			"Aucune étape active n'est autorisée entre 22:00 et 08:00. La phase au frigo ne fait que raccourcir (jamais s'allonger — la première étape doit rester à votre heure de départ ou après) jusqu'à ce que pétrissage et façonnage tombent aux heures d'éveil ; si aucune durée ne convient, le programme garde les temps naturels et avertit à la place.",
		info_flour_title: 'Force de la farine (W)',
		info_flour_body:
			'Le W est l’énergie de déformation mesurée à l’alvéographe Chopin — le travail que le gluten encaisse avant de se déchirer. Il n’indique PAS la quantité d’eau que la farine absorbe : c’est une mesure distincte, au farinographe, qui dépend des protéines, de l’amidon endommagé et des pentosanes. Le W ne touche donc ici ni l’hydratation, ni les masses d’ingrédients, ni le calcul de la levure. Ce qu’il prédit, c’est la tolérance à la fermentation. Knead Time interpole une bonne fenêtre entre trois points de référence — W 180 : 2–4 h à température ambiante / 6–12 h au froid ; W 265 : 4–10 h / 16–40 h ; W 310 : 6–18 h / 24–72 h — en heures logarithmiques, car la tolérance croît géométriquement avec le W, et borne au lieu d’extrapoler aux extrémités. Les bornes hautes sont calibrées sur les durées de fermentation publiées des farines proposées ; la borne basse est volontairement généreuse, car utiliser une farine forte pour une fermentation courte gaspille la farine sans abîmer la pâte. Chaque bande est découpée sur son propre régime (au-delà de 16 h, l’app passe au froid, jamais sans réfrigérateur), une farine faible n’offre donc aucune zone au froid. Ce sont des heures après le pétrissage final — les moulins publient leurs plages pour une pâte directe, qui commence à fermenter au pétrissage. Avec une biga ou un poolish, ses heures de maturation ne comptent pas contre la bande : la farine qu’il contient est sa propre part, et la pratique italienne cite les deux séparément (« biga 16 h, puis 6 h »). Sur le curseur, la bande est donc décalée de la durée du préferment, la carte affiche les deux chiffres, et la farine du préferment n’est pas jugée, puisque l’application ne demande pas laquelle on y met. Une fenêtre hors bande déclenche un avertissement et coûte 1,5 point par heure, plafonné à 12. Une farine plus forte que le point de référence le plus haut partage sa bande : faute d’une durée de fermentation publiée sur laquelle s’appuyer, nous bornons plutôt que d’inventer une tolérance plus longue. Quand vous changez l’heure de cuisson ou la farine, la fenêtre est resélectionnée : la plus longue qui tient avant la cuisson et reste dans cette bande, arrondie à l’heure inférieure. Cette valeur reçoit son propre cran sur le curseur, marqué par le bas, pour que vous puissiez toujours y revenir. Si la bande d’une farine se referme avant la fenêtre la plus courte du curseur, vous obtenez cette plus courte. Le curseur lui-même se déplace entre les fenêtres réellement utilisées à Naples — 6, 8, 12, 16, 18, 24, 36, 48 et 72 heures — plus un cran à 80 h qui n’est pas une durée canonique mais le plafond de ce planning : la phase au froid est bornée, donc environ 78 h est la plus longue fenêtre que même un préferment maximal peut remplir.',
		info_flour_avpn:
			'Le · AVPN après le nom d’une farine signifie que son moulin figure au registre des fournisseurs agréés de l’Associazione Verace Pizza Napoletana — l’association qui tient les règles de la Vera Pizza Napoletana —, tel que ce registre le publie lui-même (vérifié en octobre 2026). Il marque le moulin, ce n’est pas un certificat pour ce sac précis, et il ne change aucun calcul : ni la plage, ni la fenêtre, ni un gramme.',
		pizzaCount: 'Pizzas',
		ballWeight: 'Pâton (g)',
		ballWeight_round: 'Arrondir',
		ballWeight_round_help: 'Ajuste le pâton pour que farine et eau tombent sur des valeurs rondes.',
		hydration: 'Hydratation (%)',
		hydration_help: 'Eau en pourcentage de la farine.',
		salt: 'Sel (% de farine)',
		saltAdjustment_toggle: 'Ajuster la dose de levure selon la teneur en sel (expérimental)',
		saltAdjustment_help:
			'Le sel ralentit la pousse : avec moins de sel, il faut moins de levure. À 3 % de sel, la dose reste la même. Les horaires ne changent pas.',
		saltAdjustment_inactive:
			'Ajustement selon la teneur en sel en pause. Comptez au moins 3 h du début à l’enfournement, le tout à température ambiante. Utilisez de la levure fraîche ou sèche, sans pré-ferment, huile ni sucre.',
		saltAdjustment_active: 'Ajustement expérimental selon la teneur en sel : {amount} de levure.',
		saltAdjustment_capped:
			'La limite de {limit} vaut uniquement pour l’ajustement ; la recette garde le pourcentage de sel choisi.',
		oil: 'Huile (% de farine)',
		oil_help:
			"Huile d'olive ou similaire. 0 % pour une napolitaine ; 2–5 % pour les pâtes enrichies.",
		sugar: 'Sucre (% de farine)',
		sugar_help:
			'Sucre ou malt diastasique. 0 % pour la napolitaine ; ~1–2 % aident la coloration dans les fours moins chauds.',
		yeastType: 'Levure',
		yeast_fresh: 'Levure fraîche (cube)',
		yeast_instant: 'Levure sèche instantanée',
		yeast_active_dry: 'Levure sèche active',
		yeast_active_dry_help:
			"Délayez la levure sèche active dans un peu de l'eau de la recette pendant 5 à 10 minutes avant de pétrir.",
		yeast_sourdough: 'Levain',
		starterHydration: 'Hydratation du levain (%)',
		starterHydration_help: "100% signifie autant de farine que d'eau.",
		roomTemp: 'Température ambiante (°C)',
		roomTemp_help:
			"Les cuisines plus chaudes accélèrent la fermentation — c'est ce qui guide le calcul.",
		fridgeTemp: 'Température du frigo (°C)',
		fridgeTemp_help:
			'Utilisée seulement pendant la phase au frigo. Les frigos domestiques sont à 2–7 °C.',
		flour: 'Farine',
		flour_help: 'La force (W) détermine combien de temps la pâte supporte la fermentation.',
		flour_band_weak: 'Trop faible pour une longue fermentation',
		flour_band_sameDay: 'Le jour même — jusqu’à 12 h',
		flour_band_day24: 'Environ 24 h',
		flour_band_day48: 'Environ 48 h',
		flour_band_day72: 'Longue — 48 à 72 h',
		flour_band_veryStrong: 'Très forte — pour biga et mélanges',
		'flour_supermarket-00': 'Farine tipo 00 de supermarché',
		'flour_caputo-doppio-zero': 'Caputo Doppio Zero tipo 00',
		'flour_5stagioni-napoletana': 'Le 5 Stagioni Pizza Napoletana',
		'flour_caputo-pizzeria': 'Caputo Pizzeria',
		'flour_polselli-classica': 'Polselli Classica',
		'flour_caputo-nuvola': 'Caputo Nuvola tipo 0',
		'flour_caputo-saccorosso': 'Caputo Saccorosso',
		'flour_dallagiovanna-classica-oro': 'Dallagiovanna Classica Oro',
		'flour_dallagiovanna-napoletana': 'Dallagiovanna La Napoletana',
		'flour_caputo-cuoco': 'Caputo Cuoco (Chef)',
		'flour_caputo-nuvola-super': 'Caputo Nuvola Super tipo 0',
		'flour_dallagiovanna-uniqua-blu': 'Dallagiovanna Uniqua Blu tipo 1',
		flour_custom: 'Force personnalisée',
		flour_none: 'Non précisée',
		flour_option: '{name} (W {w})',
		flour_option_avpn: '{name} (W {w}) · AVPN',
		flourW: 'Force de la farine (W)',
		flourW_help:
			'Valeur alvéographique indiquée sur le paquet. Un W plus élevé supporte une fermentation plus longue.',
		mixingMethod: 'Pétrissage',
		mixingMethod_help:
			"Un pétrin à spirale pétrit le plus efficacement ; un robot pâtissier demande plus de temps ; le pétrissage à la main est le plus long et réchauffe le moins la pâte — l'étape de pétrissage et la température d'eau recommandée s'adaptent.",
		mixing_spiral: 'Pétrin à spirale',
		mixing_stand: 'Robot pâtissier',
		mixing_hand: 'À la main',
		preFerment: 'Pré-ferment',
		preFerment_biga: "Biga (ferme, ~50% d'hydratation)",
		preFerment_poolish: "Poolish (liquide, 100% d'hydratation)",
		preFermentFlour_biga: 'Farine de la biga (% du total)',
		preFermentFlour_poolish: 'Farine du poolish (% du total)',
		preFerment_sum_help:
			'Ensemble, les deux pré-ferments peuvent porter au maximum 80% de la farine.',
		preFermentTemp: 'Température du pré-ferment (°C)',
		preFermentTemp_toggle: 'Mûrit dans un endroit plus frais (cave, cave à vin)',
		preFermentTemp_help:
			'Là où repose la biga ou le poolish pendant la maturation. Les endroits plus frais allongent la maturation — le programme et les quantités de levure en tiennent compte.',
		noFridge_toggle: 'Sans réfrigérateur (AVPN)',
		noFridge_help:
			'Toute la fermentation à température ambiante, comme dans le disciplinare AVPN : 12–24 h sur le plan de travail ou en chambre à 18–20 °C. Sans cette option, la pâte part au réfrigérateur dès une fenêtre de 16 h.',
		noFridge_none: 'Non utilisé',
		ballProof_toggle: 'Apprêt des pâtons au réfrigérateur',
		ballProof_help:
			"Division avant la phase froide : les pâtons mûrissent au réfrigérateur et reviennent à température sur le plan de travail avant la cuisson. Ne s'applique que si le programme comporte une phase froide.",
		autolyse_toggle: 'Repos d’autolyse avant le pétrissage',
		autolyse_help:
			"Laissez reposer la farine et l'eau 30 min avant d'ajouter le sel et la levure — moins de pétrissage, une pâte plus extensible. Uniquement sans pré-ferment.",
		mode_help:
			"La vue simple prépare des pâtons de 280 g et utilise des valeurs par défaut éprouvées pour tout le reste : 70% d'hydratation, 3% de sel, levure fraîche."
	},
	mode: {
		cold: 'Maturation au froid',
		room: 'Maturation à température ambiante',
		cold_blurb: "Longue phase au frigo — l'arôme se développe pendant la nuit.",
		room_blurb: 'Tout à température ambiante.'
	},
	steps: {
		preferment_mix_biga: 'Préparer la biga',
		preferment_mix_poolish: 'Préparer le poolish',
		preferment_temp_note:
			'Celui-ci mûrit à {temp} °C au lieu de la température ambiante — le programme en tient déjà compte.',
		preferment_mix_desc_biga:
			"Mélangez la farine, l'eau et la levure juste assez pour former un mélange grumeleux — ne pétrissez pas, la biga doit rester sablée. Couvrez et laissez maturer à température ambiante.",
		preferment_mix_desc_poolish:
			"Fouettez la farine, l'eau et la levure dans un bol jusqu'à obtenir un mélange lisse. Couvrez et laissez maturer à température ambiante.",
		prep: 'Peser et préparer',
		prep_desc:
			'Pesez chaque quantité indiquée ci-dessous — la balance bat toujours les verres doseurs.',
		prep_desc_with_preferment:
			"Pesez la farine, l'eau et le sel restants — toute la levure est déjà dans le pré-ferment.",
		prep_desc_autolyse:
			"Pesez la farine et l'eau (environ {water_temp} °C — rafraîchissez-la avec des glaçons si votre cuisine est chaude) et mélangez-les en une masse grossière et grumeleuse, sans farine sèche. Ne pétrissez pas encore ; tout le reste attend le pétrissage.",
		prep_reserve_water:
			"Avant de mélanger, réservez deux cuillères à soupe (environ 30 g) de l'eau pesée — la levure s'y dissoudra plus tard.",
		autolyse: 'Autolyse (repos)',
		autolyse_desc:
			"Couvrez le bol et laissez reposer la farine et l'eau. La farine s'hydrate complètement et le gluten commence à se former tout seul, si bien que la pâte demande moins de pétrissage et s'étire plus facilement ensuite.",
		mix: 'Pétrir la pâte',
		mix_desc:
			"Dissolvez le sel dans l'eau (environ {water_temp} °C — rafraîchissez-la avec des glaçons si votre cuisine est chaude), incorporez environ un dixième de la farine, puis ajoutez la levure et le reste de la farine.",
		mix_desc_with_biga:
			"Émiettez la biga mûre en petits morceaux, ajoutez la farine et l'eau (environ {water_temp} °C — à rafraîchir avec des glaçons si besoin) et amalgamez le tout jusqu'à obtenir une pâte cohérente, puis parsemez le sel et travaillez-le jusqu'à ne plus sentir de grains.",
		mix_desc_with_poolish:
			"Versez le poolish mûr sur la farine, ajoutez l'eau (environ {water_temp} °C — à rafraîchir avec des glaçons si besoin) avec le sel dissous dedans, et amalgamez le tout.",
		mix_desc_with_both:
			"Émiettez la biga mûre en petits morceaux et versez le poolish sur la farine, ajoutez l'eau (environ {water_temp} °C — à rafraîchir avec des glaçons si besoin) avec le sel dissous dedans, et amalgamez le tout.",
		mix_desc_autolyse:
			"Travaillez-la jusqu'à ce qu'elle disparaisse, puis parsemez le sel uniformément — sec, c'est très bien, l'humidité de la pâte le dissout — et travaillez-le jusqu'à ne plus sentir de grains.",
		mix_add_fresh:
			"Émiettez la levure fraîche dans l'eau réservée, délayez-la, puis versez-la sur la pâte reposée.",
		mix_add_instant:
			"Saupoudrez la levure sèche instantanée uniformément sur la pâte reposée — elle s'ajoute sèche.",
		mix_add_active_dry:
			"Délayez la levure sèche active dans l'eau réservée, puis versez-la sur la pâte reposée.",
		mix_add_sourdough: 'Étalez le levain sur la pâte reposée.',
		mix_technique_spiral:
			"Pétrissez au pétrin à spirale environ 10 minutes jusqu'à une pâte lisse et élastique, en gardant la pâte sous 24 °C.",
		mix_technique_stand:
			"Pétrissez au robot pâtissier avec le crochet environ 15 minutes, en raclant les bords une ou deux fois, jusqu'à une pâte lisse et élastique — il travaille moins efficacement qu'un pétrin à spirale, accordez-lui ce temps supplémentaire. Gardez la pâte sous 24 °C.",
		mix_technique_hand:
			"Pétrissez à la main environ 10 minutes, laissez reposer 5 minutes, puis pétrissez encore 5–10 minutes jusqu'à obtenir une pâte lisse et élastique, en la gardant sous 24 °C.",
		bulk_room: 'Pointage (ambiante)',
		bulk_room_desc: 'Couvrez la pâte et laissez-la lever à température ambiante.',
		bulk_cold: 'Pointage (frigo)',
		bulk_cold_desc: 'Mettez la pâte couverte au frigo — fermentation longue et lente.',
		divide: 'Diviser et bouler',
		divide_desc: 'Coupez la pâte en {n} pâtons égaux de {weight} g chacun et boulez-les serrés.',
		proof_cold: 'Apprêt (réfrigérateur)',
		proof_cold_desc:
			'Placez les pâtons couverts au réfrigérateur. Apprêt long et lent, directement dans leur bac.',
		proof_cold_detail:
			"Le froid ralentit fortement les pâtons : ils développent des arômes pendant des heures sans dépasser leur maturation — et gardent mieux leur forme qu'avec un apprêt à chaud. Laissez-les couverts pour que la surface ne sèche pas.",
		preferment_mix_detail:
			"Un pré-ferment est une petite pâte de départ qui fermente avant la pâte principale. Il développe un arôme et une force qu'une pâte du jour ne peut pas atteindre — une surface plate ou couverte de bulles après le repos, c'est exactement l'aspect d'un pré-ferment mûr.",
		prep_detail:
			"Tout peser avant de commencer garde la recette exacte — la pâte, c'est de la chimie, et une balance vaut toujours mieux qu'une estimation. Gardez le sel loin de la levure jusqu'à ce qu'ils se rencontrent dans le bol.",
		autolyse_detail:
			"Ce repos sans effort laisse la farine absorber l'eau et commencer à former du gluten toute seule. La pâte devient plus lisse, plus extensible et plus rapide à pétrir — il suffit d'attendre.",
		mix_detail:
			"L'objectif est une pâte lisse et élastique, sans zones sèches. Si elle colle au début, résistez à l'envie d'ajouter de la farine — elle se rassemble à mesure que le gluten se développe. La température de l'eau compte : elle fixe la température de la pâte pour toute la fermentation. Elle est prête quand un petit morceau s'étire assez finement pour laisser passer la lumière sans se déchirer.",
		bulk_room_detail:
			"C'est la fermentation principale : la levure produit du gaz, la pâte gonfle et développe son arôme. Gardez-la couverte pour que la surface ne sèche pas. Une cuisine plus chaude accélère la levée — le programme tient déjà compte de votre température ambiante.",
		bulk_cold_detail:
			"Le frigo ralentit fortement la fermentation : l'arôme se développe pendant des heures sans que la pâte ne surfermente. Elle continuera à lever lentement au froid — c'est normal, inutile d'aller la surveiller.",
		divide_detail:
			'Coupez la pâte avec un coupe-pâte et formez avec chaque morceau une boule serrée et lisse en repliant les bords dessous. Des pâtons serrés gardent leur forme et lèvent régulièrement. Posez-les soudure vers le bas, avec de la place pour gonfler, et couvrez.',
		final_proof_detail:
			"Les pâtons se détendent et gonflent une dernière fois pour pouvoir s'étirer sans se déchirer. Ils sont prêts quand ils semblent moelleux comme des coussins et qu'une légère pression du doigt remonte lentement.",
		ready_detail:
			"Étirez chaque pâton du centre vers l'extérieur en laissant le bord intact pour qu'il garde son air. Préchauffez le four avec sa pierre ou sa plaque d'acier bien à l'avance — un four domestique a besoin de 45 à 60 minutes pour atteindre sa pleine température.",
		final_proof: 'Apprêt',
		final_proof_desc:
			"Laissez les pâtons reposer à température ambiante jusqu'à ce qu'ils soient gonflés et détendus.",
		ready: 'Façonner et enfourner',
		ready_desc: 'Ouvrez chaque pâton, garnissez, au four.'
	},
	schedule: {
		heading: 'Programme',
		verbosity_label: 'Descriptions des étapes',
		verbosity_descriptive: 'Détaillées',
		col_when: 'Quand',
		col_step: 'Étape',
		col_duration: 'Durée',
		duration_minutes: '{n} min',
		duration_hours: '{n} h',
		duration_hours_minutes: '{h} h {m} min',
		duration_range: '{low}–{high}',
		source_timing_label: 'Original : {duration}',
		icon_active: 'Étape active',
		icon_passive: 'Attente',
		window_label: 'Fenêtre de fermentation',
		window_in_band: 'Dans la tolérance de cette farine',
		window_split_biga: 'Biga {preferment}, puis {dough} de pâte',
		window_split_poolish: 'Poolish {preferment}, puis {dough} de pâte',
		window_out_of_band: 'Hors de la tolérance de cette farine',
		window_no_band: 'Cette farine est trop faible pour une fermentation au froid.',
		window_no_flour: 'Choisis une farine pour voir sa tolérance.',
		window_overrun:
			'Cette fenêtre devrait commencer dans le passé. La plus longue qui tient encore avant la cuisson est {max}.',
		window_ideal: 'Idéal pour cette farine',
		window_use_ideal: 'Choisir l’idéal',
		window_limit_label: 'Limite fixée par l’heure « Prêt à enfourner »',
		window_start_moved:
			'Cette fenêtre décale ton début à un autre jour — {start}. Vérifie que tu es disponible.',
		window_capped_by_bake:
			'D’ici à la cuisson, il y a de la place pour {max}. Cette farine supporte jusqu’à {band} — choisis une heure de cuisson plus tardive pour en profiter.',
		window_started_ago:
			'Cette fenêtre a commencé il y a {ago} — décale l’heure de cuisson ou choisis une fenêtre plus courte.',
		window_benefit_short:
			'En dessous de 12 heures, la levure produit surtout du gaz. Laisse plus de temps à la pâte et les enzymes de la farine entrent en jeu : l’amidon se transforme en sucre et le gluten se détend.',
		window_benefit_medium:
			'Assez long pour que les enzymes comptent. L’amidon devient du sucre qui approfondit le goût et colore la croûte, et le gluten se détend : le pâton s’ouvre sans résister. Une fermentation longue dégrade aussi une partie des fructanes de la farine, ce qui explique pourquoi beaucoup trouvent cette pâte plus digeste.',
		window_benefit_long:
			'Le bout du spectre côté goût : la maturation lente développe des arômes qu’une pousse courte n’atteint jamais, la pâte se travaille tout en souplesse, et il faut si peu de levure que rien n’a le goût de levure. Au-delà, les gains s’aplatissent et c’est la force de la farine qui devient la limite — c’est ce que surveille la bande ci-dessus.',
		now: 'Maintenant'
	},
	quality: {
		step_imperfect: 'Cette étape s’écarte du programme naturel du calcul.',
		flag_night: 'A lieu entre 22h et 08h.',
		flag_cold_bulk_shifted: 'Raccourcie pour sortir les étapes actives de la nuit.',
		flag_cold_bulk_clamped_short:
			'La fenêtre force le pointage au frigo au-delà de sa durée naturelle.',
		flag_cold_bulk_clamped_long: 'La fenêtre dépasse le plafond de 48 h de pointage au frigo.',
		flag_preferment_clamped_short:
			'Pré-ferment au plancher de 8 h ; la cuisine est plus chaude que prévu.',
		flag_preferment_clamped_long:
			'Pré-ferment au plafond de 24 h ; la cuisine est plus froide que prévu.',
		fit_heading: 'note',
		fit_perfect: 'Le programme et la recette correspondent au canon napolitain contemporain.',
		fit_aria: '{stars}/5 note, recette notée {stars} étoiles sur 5',
		factor_cold_bulk_shifted:
			'Pointage au frigo raccourci de {delta} h pour éviter une étape la nuit.',
		factor_cold_bulk_clamped_short:
			'La fenêtre force le pointage au frigo {delta} h au-delà de sa durée naturelle.',
		factor_cold_bulk_clamped_long:
			'La fenêtre demande {delta} h de pointage au frigo en plus du plafond de 48 h.',
		factor_preferment_clamped_short:
			'Pré-ferment {delta} h sous le plancher de 8 h — la cuisine chaude le ferait mûrir plus tôt, ou la fenêtre l’a raccourci.',
		factor_preferment_clamped_long:
			'Pré-ferment limité à 24 h — {delta} h plus court que ce que veut la cuisine.',
		factor_night_step: 'Une étape active tombe quand même la nuit après ajustement.',
		factor_infeasible: 'La fenêtre est trop courte pour faire fermenter la pâte.',
		factor_hydration_off: 'L’hydratation est {delta}% hors du range contemporain 60–80%.',
		factor_salt_off: 'Le sel est {delta}% hors de la plage AVPN 2,2–3,75%.',
		factor_ball_weight_off: 'Le poids du pâton est {delta} g hors de la plage AVPN 200–280 g.',
		factor_room_temp_off:
			'La température de la cuisine est {delta} °C hors du range confortable 14–30 °C.',
		factor_fridge_temp_off:
			'La température du frigo est {delta} °C hors du range 2–8 °C pour le pointage au frigo.',
		factor_flour_window_off:
			'La fenêtre dépasse de {delta} h la tolérance de fermentation de la farine.',
		factor_yeast_extreme: 'La levure calculée est hors du range typique 0,05–1,5%.'
	},
	ingredients: {
		heading: 'Ingrédients',
		flour: 'Farine',
		water: 'Eau',
		salt: 'Sel',
		oil: 'Huile',
		sugar: 'Sucre',
		fresh_yeast: 'Levure fraîche',
		instant_yeast: 'Levure sèche instantanée',
		active_dry_yeast: 'Levure sèche active',
		sourdough_starter: 'Levain',
		fresh_yeast_inline: 'levure fraîche',
		sourdough_starter_inline: 'levain',
		total: 'Pâte totale',
		scale_hint:
			'Pour de si petites quantités, utilisez une balance précise à 0,01 g près ou pesez dix fois la dose et prenez-en un dixième.',
		preFerment_heading_biga: 'Biga (pré-ferment)',
		preFerment_heading_poolish: 'Poolish (pré-ferment)',
		preFerment_help: 'À préparer la veille, laisser maturer la nuit à température ambiante.',
		mainDough_heading: 'Pâte principale',
		mainDough_help: 'À pétrir le jour de la cuisson, avec le pré-ferment mûr.',
		totals_heading: 'Total'
	},
	myRecipes: {
		heading: 'Mes recettes',
		intro: 'Enregistrées sur cet appareil — rien ne quitte votre navigateur.',
		empty:
			"Rien d'enregistré pour l'instant — utilisez « Enregistrer la recette » dans le menu du programme.",
		open_link: 'Ouvrir',
		delete_label: 'Supprimer'
	},
	actions: {
		menu: 'Actions',
		download_ics: 'Télécharger .ics',
		print: 'Imprimer / Enregistrer en PDF',
		share: 'Copier le lien',
		copied: 'Copié !',
		copy_failed: 'Copie impossible — le lien est dans la barre d’adresse.',
		share_help: "La recette est dans l'URL — toute personne avec le lien obtient la même pâte.",
		save_recipe: 'Enregistrer la recette',
		save_recipe_prompt: 'Nom de cette recette :',
		save_confirm: 'Enregistrer',
		cancel: 'Annuler'
	},
	print: {
		recipe_heading: 'Recette',
		scan_to_open: 'Scannez pour ouvrir la recette'
	},
	reminders: {
		menu_item: 'Me rappeler sur cet appareil…',
		button: 'Me rappeler',
		button_help:
			'Recevoir sur cet appareil une notification pour chaque étape manuelle, à son heure.',
		dialog_heading: 'Rappels des étapes sur cet appareil',
		dialog_intro:
			'Une notification pour chaque étape active, à son heure, même l’app fermée. Sur un iPhone, l’app doit être sur l’écran d’accueil.',
		privacy:
			'Les titres et les heures de vos étapes sont envoyés à kneadtime.k8s.wlkr.ch, le seul serveur que fait tourner Knead Time, et sont supprimés un jour après la cuisson ou dès que vous désactivez les rappels.',
		needs_install:
			'Ajoutez Knead Time à l’écran d’accueil depuis la feuille de partage de Safari et ouvrez-le depuis là — un onglet Safari ne peut pas recevoir de notifications.',
		unsupported: 'Ce navigateur ne peut pas recevoir de notifications push.',
		denied: 'Les notifications sont bloquées pour Knead Time dans les réglages de ce navigateur.',
		none_ahead:
			'Toutes les étapes de ce programme sont déjà derrière vous — il n’y a plus rien à rappeler.',
		count_one: 'Un rappel : {title}, {when}.',
		count_many: '{n} rappels, le premier pour {title}, {when}.',
		set: 'Activer les rappels',
		update: 'Mettre à jour les rappels',
		working: 'Configuration en cours…',
		done: 'Rappels activés. Une notification de test est en route.',
		done_no_receipt: 'Rappels activés.',
		off: 'Désactiver',
		off_done: 'Rappels désactivés.',
		lost: 'Ce navigateur a perdu son abonnement — cela arrive quand l’icône est retirée de l’écran d’accueil — donc aucun rappel n’est activé.',
		close: 'Fermer',
		error: 'Impossible d’activer les rappels',
		error_reason: '{error} : {reason}',
		error_permission: 'l’autorisation n’a pas été accordée',
		stale: 'Les rappels sur cet appareil correspondent à une version antérieure de ce programme.',
		receipt_title: 'Rappels activés',
		guide: 'Comment fonctionnent les rappels'
	},
	reset: {
		group: 'Cet appareil',
		menu_item: 'Réinitialiser cet appareil…',
		heading: 'Réinitialiser cet appareil',
		intro:
			'Knead Time oublie ce qu’il a retenu sur cet appareil et reprend à la première question.',
		goes: 'Sont oubliés :',
		item_recipe: 'la recette sur laquelle vous travailliez',
		item_reminders:
			'les rappels des étapes — le serveur des rappels est prié de supprimer le planning de cet appareil',
		item_view: 'simple ou toutes les options',
		item_verbosity: 'étapes courtes ou détaillées',
		item_theme: 'le thème',
		item_language: 'la langue',
		kept: 'Vos recettes enregistrées restent.',
		permission:
			'L’autorisation du navigateur d’afficher des notifications reste telle quelle : une page ne peut pas la retirer. Vous pouvez la modifier dans les réglages du navigateur.',
		confirm: 'Réinitialiser',
		working: 'Réinitialisation…'
	},
	warnings: {
		severity_danger: 'Avertissement',
		severity_info: 'Remarque',
		stamp_too_short: 'Trop court',
		stamp_night_step: 'Étape de nuit',
		stamp_flour_window_long: 'Farine dépassée',
		stamp_flour_window_short: 'Farine sous-exploitée',
		stamp_too_cold: 'Cuisine fraîche',
		stamp_too_warm: 'Cuisine chaude',
		fix_ready_by: 'Changer l’heure de cuisson',
		fix_window: 'Changer la fenêtre',
		fix_room_temp: 'Changer la température ambiante',
		too_short:
			'Pas assez de temps. Choisissez un moment plus tardif ou acceptez une pâte sous-fermentée.',
		too_cold: 'Cuisine fraîche — la fermentation sera lente à cette température.',
		too_warm: 'Cuisine chaude — la pâte risque la sur-fermentation. Surveillez-la.',
		yeast_tiny: 'Très peu de levure — utilisez une balance précise à 0,01 g près.',
		yeast_large: 'Quantité de levure inhabituelle — vérifiez les valeurs.',
		flour_window_long:
			'Plus longue que cette farine ne le supporte — le gluten risque de se dégrader avant la cuisson.',
		flour_window_short:
			'Plus courte que nécessaire pour cette farine — une farine plus faible suffirait.',
		night_step:
			'Une étape tombe encore entre 22:00 et 08:00. Décalez la cuisson pour que toutes les tâches soient en journée.'
	},
	footer: {
		about: 'Calculateur de pâte à pizza napolitaine ancré dans le temps.',
		source: 'Code source',
		docs: 'Documentation',
		support: 'Support',
		license: '© {year} Jan Welker · Sous licence Apache 2.0'
	},
	community: {
		heading: 'Recettes de la communauté',
		intro: 'URLs partagées par d’autres boulangers. Clique une ligne pour charger la recette.',
		empty: 'Aucune recette pour l’instant — sois le premier à contribuer.',
		contribute: {
			before_md: 'Ajoute la tienne en modifiant ',
			md: 'community.md',
			between: ' et en ouvrant une ',
			pr: 'pull request',
			after: '.'
		},
		col_name: 'Boulanger',
		col_date: 'Ajoutée',
		col_pizzas: 'Pizzas',
		col_ball: 'Pâton',
		col_hydration: 'Hydratation',
		col_salt: 'Sel',
		col_yeast: 'Levure',
		col_temp: 'Pièce',
		col_fridge: 'Frigo',
		col_preFerment: 'Pré-ferment',
		col_open: 'Recette',
		open_link: 'Ouvrir',
		details_label: 'Détails'
	},
	pizzerias: {
		heading: 'Recettes de 50 Top Pizza',
		intro:
			'Recettes de pâte tirées du guide 50 Top Pizza, encodées pour Knead Time. Ouvrez-en une et ajustez l’heure de cuisson.',
		empty: 'Aucune pizzéria pour le moment.',
		contribute: {
			before_md: 'Vous connaissez la recette publiée d’un pizzaïolo ? Ajoutez-la à ',
			md: 'pizzerias.md',
			between: ' et ouvrez une ',
			pr: 'pull request',
			after: '.'
		},
		col_pizzeria: 'Pizzéria',
		col_location: 'Lieu',
		place: '{city}, {country}',
		col_rankings: 'Classements',
		col_pizzas: 'Pizzas',
		col_ball: 'Pâton',
		col_hydration: 'Hydratation',
		col_salt: 'Sel',
		col_oil: 'Huile',
		col_sugar: 'Sucre',
		col_yeast: 'Levure',
		col_temp: 'Pièce',
		col_fridge: 'Frigo',
		col_preFerment: 'Pré-ferment',
		col_open: 'Recette',
		col_source: 'Source',
		open_link: 'Ouvrir',
		source_link: 'Source',
		details_label: 'Détails',
		list_italy: 'IT',
		list_world: 'Monde'
	},
	nav: {
		plan: 'Votre programme',
		library: 'Recettes',
		adjust: 'Modifier la recette',
		menu: 'Menu',
		back: 'Retour',
		next: 'Suivant',
		see_plan: 'Voir le programme',
		skip: 'Aller directement au programme',
		restart: 'Se laisser guider',
		progress: 'Question {n} sur {total}',
		questions: 'Questions'
	},
	ask: {
		when_question: 'Quand allez-vous manger ?',
		when_lede:
			'Chaque étape se calcule à rebours à partir de ce moment — c’est donc la seule chose qu’il vaut vraiment la peine de bien choisir.',
		pizzas_question: 'Combien de pizzas ?',
		pizzas_lede: 'Un pâton pour chacune. Vous pourrez changer leur taille plus tard.',
		flour_question: 'Quelle farine avez-vous dans le placard ?',
		flour_lede:
			'C’est la force qui détermine combien de temps la pâte peut fermenter avant que le gluten ne lâche.',
		window_question: 'Combien de temps doit-elle fermenter ?',
		window_lede:
			'Plus c’est long, meilleur c’est — jusqu’à la limite que votre farine peut porter. La zone verte est celle où ce paquet se sent bien.',
		method_question: 'Comment allez-vous la pétrir ?',
		method_lede: 'Cela fixe la durée du pétrissage et la fraîcheur que doit avoir votre eau.',
		running_heading: 'Votre programme jusqu’ici',
		running_start: 'Vous commencez',
		running_ferment: 'Elle fermente',
		running_flour: 'Farine',
		running_steps: '{n} étapes',
		fewer: 'Une de moins',
		more: 'Une de plus'
	},
	plan: {
		heading: 'Votre programme',
		ready_label: 'Prêt à enfourner',
		batch: '{n} pizzas de {weight} g',
		edit_hint: 'Chaque valeur soulignée s’ouvre pour être modifiée.',
		more_options: 'Plus d’options…',
		more_options_label: 'Pâte, levure, températures'
	},
	adjust: {
		heading: 'Ajuster la recette',
		live: 'En l’état',
		view_simple: 'Simple',
		view_all: 'Toutes les options',
		group_when: 'Quand',
		group_batch: 'Fournée',
		group_dough: 'Pâte',
		group_leaven: 'Ce qui la fait lever',
		group_proof: 'Où elle pousse',
		done: 'Terminé'
	},
	library: {
		heading: 'Partir d’une recette',
		intro:
			'Ouvrez-en une et elle devient la vôtre : changez ce que vous voulez, le programme suit.',
		back: 'Retour à votre programme'
	}
};

const nl: Messages = {
	app: {
		title: 'Knead Time',
		tagline: 'Wanneer wil je bakken? De rest werkt vanaf dat moment terug.',
		langLabel: 'Taal',
		themeLabel: 'Thema',
		theme_auto: 'Systeemthema',
		theme_light: 'Licht thema',
		theme_dark: 'Donker thema'
	},
	form: {
		heading: 'Jouw recept',
		section_when: 'Wanneer',
		section_recipe: 'Recept',
		startAt: 'Starttijd',
		startAt_clamped:
			'Een starttijd na het bakken heeft geen zin — hij is op de baktijd gezet. Kies een eerder begin of een latere baktijd.',
		startAt_help:
			'Het vroegste moment waarop je beschikbaar bent. De stappen worden verdeeld tussen dit moment en het bakken.',
		startAt_now: 'Nu',
		readyBy: 'Klaar om te bakken',
		readyBy_help: 'Het moment dat de eerste pizza in de oven gaat.',
		field_date: 'Datum',
		field_time: 'Tijd',
		info_heading: 'Geek-modus: de wiskunde achter het schema',
		info_intro:
			'Fermentatie gemodelleerd als een kinetisch proces; het schema loopt achterwaarts vanaf je baktijd.',
		info_q10_title: 'Q10 = 2 — snelheid verdubbelt per +10 °C',
		info_q10_caption: 'Temperatuurfactor (referentie 22 °C):',
		info_units_title: 'Fermentatie-eenheden',
		info_units_body:
			'Elke fase levert uren × f(T) "equivalente uren bij 22 °C". De som moet een doel bereiken:',
		info_units_fresh: 'Verse gist: 1,6 eenheden (≈ 0,2% × 8 u bij 22 °C)',
		info_units_sourdough: 'Zuurdesem: 160 eenheden (~100× minder actief per gram)',
		info_units_solve:
			'Het gistpercentage lost het doel op. Gedeelde fasen (bulkrijs, narijs) hebben w = 1; de fase van een voordeeg telt alleen voor de gistfractie die het draagt — zijn aandeel in de voordeegbloem:',
		info_units_carriers:
			'Er wordt gerekend in verse-gist-termen; het gekozen type wordt aan het einde omgerekend naar massa: instant gedroogd ≈ een derde, actief gedroogd ≈ 0,4×, zuurdesem ≈ 100× van de verse hoeveelheid.',
		info_salt_title: 'Hoe zout de hoeveelheid gist beïnvloedt',
		info_salt_body:
			'Deze experimentele aanpassing staat standaard uit. Met de formule van Japi schat Knead Time hoeveel gist je nodig hebt op basis van de zoutconcentratie in het water. Dit geldt alleen voor deeg met verse of gedroogde gist, zonder voordeeg, olie of suiker. Tussen de start en het bakken moet minstens 3 uur zitten. Het deeg blijft op kamertemperatuur. Hydratatie (H) en zout (S) zijn percentages van het bloemgewicht. Alleen bij de berekening van R begrenst Knead Time S op 2–3,5%. Bij 3% zout is R altijd 1, ongeacht de hydratatie. Knead Time vermenigvuldigt het berekende gistpercentage één keer met R en berekent daarna het gewicht van de ingrediënten. Het schema blijft gelijk.',
		info_preferment_title: 'Voordeeg als fermentatiefase',
		info_preferment_body:
			'Biga en poolish zijn niet decoratief — elk voegt zijn eigen fase toe aan de som van equivalente uren, waardoor het gistpercentage navenant daalt. Samen ingeschakeld rijpen ze parallel en eindigen beide bij het voorbereiden; elke fase wordt gewogen naar zijn bloemaandeel. Referentiebelasting bij 22 °C:',
		info_preferment_biga: 'Biga: 14 u-equivalent bij 22 °C',
		info_preferment_poolish: 'Poolish: 12 u-equivalent bij 22 °C',
		info_preferment_wall:
			'De werkelijke duur wordt afgeleid van de referentiebelasting — op de voordeegtemperatuur als je die instelt, anders op kamertemperatuur — en wordt begrensd op [8 u, 24 u]:',
		info_preferment_yeast:
			'Bij recepten met gist (vers of gedroogd) zit alle gist in de voordegen — verdeeld naar hun bloemaandeel, niets op de bakdag. Een biga wordt stijf aangemaakt op 50% hydratatie, een poolish gietbaar op 100% — beide komen uit het bestaande bloem- en waterbudget van het recept. Zuurdesem negeert biga/poolish (de desem is zelf het voordeeg).',
		info_switch_title: 'Wissel koelkast ↔ kamer',
		info_switch_body:
			'Na het reserveren van het langste voordeeg activeert een resterend venster van 16 u of meer een koelfase bij je gekozen koelkasttemperatuur — veel trager dan de kamerfases (4 °C ≈ 3,5× trager dan 22 °C). Kortere vensters blijven op kamertemperatuur. Met „Zonder koelkast” is er geen omschakeling: het hele venster blijft op kamertemperatuur, hoe lang ook, en de koelkasttemperatuur en het rijzen van de bollen in de koelkast worden niet gebruikt.',
		info_budget_title: 'Hoe het venster wordt verdeeld',
		info_budget_body:
			'Vast handwerk gaat er eerst af: 15 min voorbereiden + 15 min mengen (20 in de keukenmachine, 25 met de hand) + 15 min verdelen, plus 60 min rust en in de koelmodus de vaste narijs van 4 u. In de kamermodus krijgt de narijs een derde van het resterende budget (hoogstens 90 min) en de rest gaat naar de bulkrijs. In de koelmodus gaat de hele rest naar de koelfase, begrensd op 48 u. Past zelfs dat niet, dan krimpt eerst de koelfase en daarna de voordegen — de eerste stap valt nooit vóór je starttijd. Bij koude narijs verschuift dezelfde koude fase gewoon naar de andere kant van het verdelen: de bollen rijpen in de koelkast in plaats van het deeg.',
		info_autolyse_title: 'Autolyse-rust',
		info_autolyse_body:
			'Zonder voordeeg voegt het schema tussen het voorbereiden en het kneden een rust van 30 min met alleen bloem en water in (een biga of poolish laat de bloem al rusten, daar vervalt hij). Omdat er nog geen gist bij is, is de rust geen rijsfase: hij gaat net als het vaste handwerk van het rijsbudget af, zodat de berekende gist heel licht stijgt om dezelfde totale rijs te houden. Experts kunnen hem uitzetten; in de eenvoudige weergave blijft hij aan.',
		info_water_title: 'Temperatuur van het kneedwater',
		info_water_body:
			'De regel van de gewenste deegtemperatuur mikt op 23 °C na het kneden, met de bloem verondersteld op kamertemperatuur. De wrijving is de warmte die het kneden toevoegt: ongeveer 24 °C in de spiraalkneder, ongeveer 18 °C in de keukenmachine, ongeveer 5 °C met de hand. De aanbeveling is begrensd op [4, 35] °C:',
		info_mass_title: 'Massabalans',
		info_mass_body:
			'Bakkerpercentages met bloem = 100%. Bloem wordt opgelost uit de totale deegmassa:',
		info_mass_caption_fresh: 'Verse gist — nieuwe massa toegevoegd aan het budget:',
		info_mass_caption_sourdough:
			'Zuurdesem — desem is alleen bloem + water uit het bestaande budget, gesplitst naar zijn hydratatie (bloem = massa ÷ (1 + hydratatie/100), de rest water):',
		info_round_title: 'Ronde getallen',
		info_round_body:
			'De afrondknop verschuift het bolletjesgewicht in stappen van 0,1 g tot de bloem op een veelvoud van 100 g uitkomt — 50 g bij hoeveelheden onder 400 g bloem, zodat kleine degen een zinnig bolletjesgewicht houden. Het bolletjesgewicht blijft binnen zijn bereik van 100–600 g, dus precies aan die randen kan de bloem onrond blijven.',
		info_fit_title: 'De sterrenwaardering',
		info_fit_body:
			'Begint op 100 punten; één ster per 20. Er gaan punten af wanneer het schema moest buigen (koelfase of voordeeg buiten de natuurlijke duur, een stap vast in het nachtvenster, een onhaalbaar venster) en wanneer invoer buiten zijn banden valt: 2,2–3,75% zout en bolletjes van 200–280 g volgens het AVPN-disciplinare, en volgens de hedendaagse Napolitaanse praktijk 60–80% hydratatie, kamer 14–30 °C, koelkast 2–8 °C, opgeloste gist 0,05–1,5% in verse-gist-termen (gedroogde gist en desem worden eerst omgerekend; de gistwaarschuwingen gaan af op dezelfde band) — en wanneer het venster buiten valt wat het gekozen meel verdraagt. Elke aftrek is gemaximeerd, dus één wilde invoerwaarde kan de waardering niet op nul zetten.',
		info_defaults_title: 'Standaardwaarden en grenzen',
		info_defaults_body:
			'Een nieuw bezoek begint met 6 bollen van 280 g, 70 % hydratatie, 3 % zout, geen olie of suiker, verse gist, spiraalkneder, Caputo Pizzeria (W 265), een autolyse-rust, 22 °C in de keuken en 4 °C in de koelkast (gebruikt vanaf een venster van 16 h), bakken morgen om 19:00. Verander er één en de rest blijft staan. Elk getal wordt bovendien stil binnen een band gehouden, waar het ook vandaan komt — getypt in het formulier of met de hand in een link gezet: 1–100 pizza’s, bollen 100–600 g, hydratatie 50–90 %, zout 0–5 %, olie 0–15 %, suiker 0–5 %, desemhydratatie 40–150 %, kamer 10–35 °C, koelkast 0–12 °C, voordeeg 4–35 °C, W 150–400, en elk voordeeg 5–80 % van het meel, samen hoogstens 80 %. Een leeggemaakt veld geldt als het minimum van de band in plaats van de berekening te vergiftigen. Niets wat deze app ooit geschreven heeft valt buiten deze banden, dus begrenzen verandert nooit wat een oude link bedoelde.',
		info_avpn_title: 'Knead Time en het AVPN-reglement',
		info_avpn_body:
			'De sterrenwaardering neemt haar banden voor zout en bolgewicht over uit het AVPN-disciplinare (2024); de andere beschrijven de hedendaagse Napolitaanse praktijk en wijken er bewust van af. Per liter water schrijft het disciplinare een direct deeg voor: 1,6–1,8 kg meel (55,6–62,5 % hydratatie), 40–60 g zout (2,2–3,75 %), 0,1–3 g verse gist (gedroogde gist in de verhouding 1:3, lievito madre onder 10 % van het meel), geen vet of suiker, bollen van 200–280 g en in totaal 12–24 h fermentatie, op kamertemperatuur of in rijskasten op 18–20 °C. Knead Time neemt ook nattere degen (60–80 %, standaard 70 %), biedt biga, poolish en een autolyse-rust, en stuurt het deeg vanaf een venster van 16 h naar de koelkast — behalve met „Zonder koelkast”: dan blijft een AVPN-deeg van 24 h op het aanrecht en komt het bij 18–20 °C uit op 1,2–1,7 g verse gist per liter. Een AVPN-deeg scoort toch goed: 55,6 % hydratatie kost 4 punten, geen ster. Een AVPN-deeg van 12 h bij 18–20 °C komt uit op 2,6–3,4 g verse gist per liter, dus de koelste hoek komt net boven het plafond van 3 g; met desem vraagt dezelfde duur 16–19 % desem, boven de 10 %. De gistwaarschuwingen beoordelen een veel bredere band, 0,05–1,5 %. Instant gedroogde gist wordt omgerekend met de 1:3 van het disciplinare, actieve gedroogde gist met 1:2,5 — een onderscheid dat het disciplinare niet maakt. Niets hier controleert een recept op AVPN-conformiteit.',
		info_night_title: 'Nachtvenster-bescherming',
		info_night_body:
			'Geen actieve stap toegestaan tussen 22:00 en 08:00. De koelfase krimpt alleen (groeit nooit — de eerste stap moet op of na je starttijd blijven) tot kneden en vormen in de wakkere uren vallen; werkt geen enkele lengte, dan houdt het schema de natuurlijke timing aan en waarschuwt in plaats daarvan.',
		info_flour_title: 'Sterkte van het meel (W-waarde)',
		info_flour_body:
			'De W-waarde is de vervormingsenergie uit de Chopin-alveograaf — hoeveel arbeid het gluten verdraagt voordat het scheurt. Hij zegt NIET hoeveel water het meel opneemt: dat is een aparte farinograafmeting, bepaald door eiwit, beschadigd zetmeel en pentosanen. Daarom raakt de W-waarde hier niet aan de hydratatie, de ingrediëntmassa’s of de gistberekening. Wat hij wel voorspelt is de rijstolerantie. Knead Time interpoleert een goed venster tussen drie ankerpunten — W 180: 2–4 u op kamertemperatuur / 6–12 u koud; W 265: 4–10 u / 16–40 u; W 310: 6–18 u / 24–72 u — in logaritmische uren, omdat de tolerantie geometrisch met de W-waarde groeit, en begrenst aan de randen in plaats van te extrapoleren. De bovengrenzen zijn geijkt op de gepubliceerde rijstijden van de voorgestelde melen; de ondergrens is bewust ruim, want sterk meel voor een korte rijs verspilt het meel maar bederft het deeg niet. Elke band wordt op zijn eigen regime bijgesneden (boven een venster van 16 u schakelt de app naar koud, zonder koelkast nooit), dus zwak meel biedt helemaal geen koude zone. Het gaat om uren na het hoofddeeg — molens geven hun tijden op voor een direct deeg, en dat begint bij het kneden te rijzen. Met biga of poolish tellen de rijpingsuren daarvan niet mee tegen de band: het meel daarin is het eigen deel van het voordeeg, en in Italië worden beide tijden apart opgegeven („biga 16 u, dan 6 u”). Op de schuif schuift de band daarom op met de duur van het voordeeg, de kaart toont beide getallen, en het meel in het voordeeg wordt niet beoordeeld, want de app vraagt niet welk erin gaat. Een venster buiten de band geeft een waarschuwing en kost 1,5 punt per uur, met een maximum van 12. Een meel dat sterker is dan het hoogste ankerpunt deelt diens band: zonder een gepubliceerde rijstijd om op te ankeren begrenzen we liever dan een langere tolerantie te verzinnen. Als je de baktijd of het meel wijzigt, wordt het venster opnieuw gekozen: het langste dat nog vóór het bakken past en binnen deze band blijft, naar beneden afgerond op hele uren. Die waarde krijgt een eigen stand op de schuif, van onderaf gemarkeerd, zodat je er altijd naar terug kunt. Sluit de band van een meel al vóór het kortste venster van de schuif, dan krijg je dat kortste. De schuif zelf beweegt tussen de vensters die in Napels echt gebruikt worden — 6, 8, 12, 16, 18, 24, 36, 48 en 72 uur — plus een stand op 80 h die geen gangbare tijd is maar het plafond van dit schema: de koude rijs is begrensd, dus ongeveer 78 h is het langste venster dat zelfs een maximaal voordeeg kan vullen.',
		info_flour_avpn:
			'De · AVPN achter een meelnaam betekent dat de molen in het register van goedgekeurde leveranciers van de Associazione Verace Pizza Napoletana staat — de vereniging achter de regels van de Vera Pizza Napoletana —, zoals dat register hem zelf vermeldt (gecontroleerd in oktober 2026). Het kenmerkt de molen, het is geen certificaat voor die ene zak, en het verandert geen enkele berekening: niet de band, niet het venster, geen gram.',
		pizzaCount: "Pizza's",
		ballWeight: 'Bolletje (g)',
		ballWeight_round: 'Ronde getallen',
		ballWeight_round_help: 'Past het bolletje aan zodat bloem en water op nette getallen uitkomen.',
		hydration: 'Hydratatie (%)',
		hydration_help: 'Water als percentage van de bloem.',
		salt: 'Zout (% van bloem)',
		saltAdjustment_toggle: 'Hoeveelheid gist aanpassen aan het zoutgehalte (experimenteel)',
		saltAdjustment_help:
			'Zout remt de rijs. Met minder zout heb je dus minder gist nodig. Bij 3% zout blijft de hoeveelheid gist gelijk. De tijden veranderen niet.',
		saltAdjustment_inactive:
			'Aanpassing aan het zoutgehalte gepauzeerd. Reken op minstens 3 uur van de start tot het bakken, steeds op kamertemperatuur. Gebruik verse of gedroogde gist en geen voordeeg, olie of suiker.',
		saltAdjustment_active: 'Experimentele aanpassing aan het zoutgehalte: {amount} gist.',
		saltAdjustment_capped:
			'De grens van {limit} geldt alleen voor de aanpassing; je recept houdt het gekozen zoutpercentage.',
		oil: 'Olie (% van bloem)',
		oil_help: 'Olijfolie o.i.d. 0 % voor Napolitaans; 2–5 % voor verrijkt deeg.',
		sugar: 'Suiker (% van bloem)',
		sugar_help:
			'Suiker of diastatische mout. 0 % voor Napolitaans; ~1–2 % helpt de bruining in koelere ovens.',
		yeastType: 'Gist',
		yeast_fresh: 'Verse gist (blokje)',
		yeast_instant: 'Instant gedroogde gist',
		yeast_active_dry: 'Actieve gedroogde gist',
		yeast_active_dry_help:
			'Los actieve gedroogde gist vóór het mengen 5–10 minuten op in een beetje water uit het recept.',
		yeast_sourdough: 'Zuurdesem',
		starterHydration: 'Desem-hydratatie (%)',
		starterHydration_help: '100% betekent evenveel bloem als water.',
		roomTemp: 'Kamertemperatuur (°C)',
		roomTemp_help: 'Warmere keukens rijzen sneller — dat stuurt de berekening.',
		fridgeTemp: 'Koelkasttemperatuur (°C)',
		fridgeTemp_help:
			'Alleen tijdens de koelkast-rijs gebruikt. Huishoudkoelkasten staan op 2–7 °C.',
		flour: 'Meel',
		flour_help: 'De sterkte (W-waarde) bepaalt hoe lang het deeg de rijs verdraagt.',
		flour_band_weak: 'Te zwak voor een lange rijs',
		flour_band_sameDay: 'Zelfde dag — tot 12 h',
		flour_band_day24: 'Rond 24 h',
		flour_band_day48: 'Rond 48 h',
		flour_band_day72: 'Lang — 48 tot 72 h',
		flour_band_veryStrong: 'Zeer sterk — voor biga en mengsels',
		'flour_supermarket-00': 'Supermarkt tipo 00',
		'flour_caputo-doppio-zero': 'Caputo Doppio Zero tipo 00',
		'flour_5stagioni-napoletana': 'Le 5 Stagioni Pizza Napoletana',
		'flour_caputo-pizzeria': 'Caputo Pizzeria',
		'flour_polselli-classica': 'Polselli Classica',
		'flour_caputo-nuvola': 'Caputo Nuvola tipo 0',
		'flour_caputo-saccorosso': 'Caputo Saccorosso',
		'flour_dallagiovanna-classica-oro': 'Dallagiovanna Classica Oro',
		'flour_dallagiovanna-napoletana': 'Dallagiovanna La Napoletana',
		'flour_caputo-cuoco': 'Caputo Cuoco (Chef)',
		'flour_caputo-nuvola-super': 'Caputo Nuvola Super tipo 0',
		'flour_dallagiovanna-uniqua-blu': 'Dallagiovanna Uniqua Blu tipo 1',
		flour_custom: 'Eigen W-waarde',
		flour_none: 'Niet opgegeven',
		flour_option: '{name} (W {w})',
		flour_option_avpn: '{name} (W {w}) · AVPN',
		flourW: 'Sterkte van het meel (W-waarde)',
		flourW_help:
			'Alveograafwaarde van de verpakking. Een hogere W-waarde houdt een langere rijs vol.',
		mixingMethod: 'Kneden',
		mixingMethod_help:
			'Een spiraalkneder kneedt het efficiëntst; een keukenmachine heeft langer nodig; met de hand kneden duurt het langst en verwarmt het deeg het minst — de kneedstap en de aanbevolen watertemperatuur passen zich aan.',
		mixing_spiral: 'Spiraalkneder',
		mixing_stand: 'Keukenmachine',
		mixing_hand: 'Met de hand',
		preFerment: 'Voordeeg',
		preFerment_biga: 'Biga (stevig, ~50% hydratatie)',
		preFerment_poolish: 'Poolish (vloeibaar, 100% hydratatie)',
		preFermentFlour_biga: 'Biga-bloem (% van totaal)',
		preFermentFlour_poolish: 'Poolish-bloem (% van totaal)',
		preFerment_sum_help: 'Samen mogen de twee voordegen maximaal 80% van de bloem bevatten.',
		preFermentTemp: 'Voordeegtemperatuur (°C)',
		preFermentTemp_toggle: 'Rijpt op een koelere plek (kelder, wijnkoelkast)',
		preFermentTemp_help:
			'Waar de biga of poolish staat tijdens het rijpen. Koelere plekken rekken de rijping — het schema en de gisthoeveelheden houden er rekening mee.',
		noFridge_toggle: 'Zonder koelkast (AVPN)',
		noFridge_help:
			'De hele rijs op kamertemperatuur, zoals in het AVPN-disciplinare: 12–24 u op het aanrecht of in een rijskast op 18–20 °C. Zonder deze optie gaat het deeg vanaf een venster van 16 u de koelkast in.',
		noFridge_none: 'Niet gebruikt',
		ballProof_toggle: 'Deegbollen in de koelkast laten rijzen',
		ballProof_help:
			'Verdelen vóór de koude fase: de bollen rijpen in de koelkast en komen voor het bakken op temperatuur op het aanrecht. Geldt alleen als het schema een koude fase heeft.',
		autolyse_toggle: 'Autolyse-rust voor het kneden',
		autolyse_help:
			'Laat bloem en water 30 min rusten voordat het zout en de gist erbij gaan — minder kneden, een rekbaarder deeg. Alleen zonder voordeeg.',
		mode_help:
			'De eenvoudige weergave maakt deegbollen van 280 g en gebruikt beproefde standaardwaarden voor al het andere: 70% hydratatie, 3% zout, verse gist.'
	},
	mode: {
		cold: 'Koelkast-rijs',
		room: 'Kamertemperatuur-rijs',
		cold_blurb: 'Lange koelkastfase — smaak ontwikkelt zich terwijl je slaapt.',
		room_blurb: 'Alles op kamertemperatuur.'
	},
	steps: {
		preferment_mix_biga: 'Biga mengen',
		preferment_mix_poolish: 'Poolish mengen',
		preferment_temp_note:
			'Deze rijpt op {temp} °C in plaats van op kamertemperatuur — het schema houdt er al rekening mee.',
		preferment_mix_desc_biga:
			'Meng bloem, water en gist net genoeg om kruimels te krijgen — niet kneden, de biga moet kruimelig blijven. Dek af en laat op kamertemperatuur rijpen.',
		preferment_mix_desc_poolish:
			'Klop bloem, water en gist in een kom glad. Dek af en laat op kamertemperatuur rijpen.',
		prep: 'Wegen en klaarzetten',
		prep_desc:
			'Weeg elke hieronder vermelde hoeveelheid af — een weegschaal wint het altijd van maatbekers.',
		prep_desc_with_preferment:
			'Weeg de resterende bloem, water en zout af — de gist zit volledig in het voordeeg.',
		prep_desc_autolyse:
			'Weeg de bloem en het water af (ongeveer {water_temp} °C — koel het met ijsblokjes als je keuken warm is) en meng ze tot een ruwe, klonterige massa zonder droge bloem. Nog niet kneden; al het andere wacht tot het mengen.',
		prep_reserve_water:
			'Zet vóór het mengen twee eetlepels (ongeveer 30 g) van het afgewogen water apart — daarin los je straks de gist op.',
		autolyse: 'Autolyse (rust)',
		autolyse_desc:
			'Dek de kom af en laat de bloem en het water rusten. De bloem neemt het water volledig op en de gluten beginnen zich vanzelf te vormen, zodat het deeg minder kneden nodig heeft en later makkelijker uitrekt.',
		mix: 'Deeg kneden',
		mix_desc:
			'Los het zout op in het water (ongeveer {water_temp} °C — koel het met ijsblokjes als je keuken warm is), roer er ongeveer een tiende van de bloem door en voeg dan de gist en de rest van de bloem toe.',
		mix_desc_with_biga:
			'Scheur de rijpe biga in kleine stukjes, voeg de bloem en het water toe (ongeveer {water_temp} °C — eventueel met ijsblokjes koelen) en meng alles tot een samenhangend deeg, strooi daarna het zout erover en werk het erdoor tot je geen korrels meer voelt.',
		mix_desc_with_poolish:
			'Giet de rijpe poolish over de bloem, voeg het water (ongeveer {water_temp} °C — eventueel met ijsblokjes koelen) toe met het zout erin opgelost en meng alles.',
		mix_desc_with_both:
			'Scheur de rijpe biga in kleine stukjes en giet de poolish over de bloem, voeg het water (ongeveer {water_temp} °C — eventueel met ijsblokjes koelen) toe met het zout erin opgelost en meng alles.',
		mix_desc_autolyse:
			'Werk het erdoor tot je het niet meer ziet, strooi dan het zout gelijkmatig erover — droog is prima, het vocht in het deeg lost het op — en werk het erdoor tot je geen korrels meer voelt.',
		mix_add_fresh:
			'Verkruimel de verse gist in het apart gezette water, roer tot hij is opgelost en giet het over het geruste deeg.',
		mix_add_instant:
			'Strooi de instant gedroogde gist gelijkmatig over het geruste deeg — die gaat er droog in.',
		mix_add_active_dry:
			'Los de actieve gedroogde gist op in het apart gezette water en giet het over het geruste deeg.',
		mix_add_sourdough: 'Verdeel de zuurdesem over het geruste deeg.',
		mix_technique_spiral:
			'Kneed in de spiraalkneder ongeveer 10 minuten tot een glad en elastisch deeg en houd de deegtemperatuur onder 24 °C.',
		mix_technique_stand:
			'Kneed in de keukenmachine met de deeghaak ongeveer 15 minuten en schraap het deeg een of twee keer van de rand, tot het glad en elastisch is — hij werkt minder efficiënt dan een spiraalkneder, dus gun hem die extra tijd. Houd de deegtemperatuur onder 24 °C.',
		mix_technique_hand:
			'Kneed met de hand ongeveer 10 minuten, laat 5 minuten rusten en kneed dan nog 5–10 minuten tot een glad en elastisch deeg en houd de deegtemperatuur onder 24 °C.',
		bulk_room: 'Bulkrijs (kamer)',
		bulk_room_desc: 'Dek het deeg af en laat het rijzen op kamertemperatuur.',
		bulk_cold: 'Bulkrijs (koelkast)',
		bulk_cold_desc: 'Zet het afgedekte deeg in de koelkast — lange, langzame rijs.',
		divide: 'Verdelen en bollen',
		divide_desc: 'Verdeel het deeg in {n} gelijke bolletjes van {weight} g en bol ze strak op.',
		proof_cold: 'Narijs (koelkast)',
		proof_cold_desc:
			'Zet de afgedekte bollen in de koelkast. Lange, langzame narijs, gewoon in hun bak.',
		proof_cold_detail:
			'De kou remt de bollen sterk af: ze bouwen urenlang smaak op zonder door te rijzen — en houden hun vorm beter dan bij een warme narijs. Houd ze afgedekt zodat het oppervlak niet uitdroogt.',
		preferment_mix_detail:
			'Een voordeeg is een klein startdeeg dat vóór het hoofddeeg fermenteert. Het bouwt smaak en kracht op die een deeg van dezelfde dag niet kan ontwikkelen — een plat of bubbelig oppervlak na het rijpen is precies hoe rijp eruitziet.',
		prep_detail:
			'Alles afwegen voordat je begint houdt het recept exact — deeg is chemie, en een weegschaal wint het altijd van gokken. Houd het zout weg van de gist tot ze elkaar in de mengkom ontmoeten.',
		autolyse_detail:
			'Deze rust zonder werk laat de bloem het water opnemen en zelf gluten opbouwen. Het maakt het deeg gladder, rekbaarder en sneller te kneden — je hoeft alleen te wachten.',
		mix_detail:
			'Je mikt op een glad, elastisch deeg zonder droge plekken. Voelt het eerst plakkerig aan, voeg dan geen extra bloem toe — het komt samen naarmate de gluten zich ontwikkelen. De watertemperatuur doet ertoe: die bepaalt de deegtemperatuur voor de hele rijs. Het is klaar als een klein stukje zo dun uitrekt dat er licht doorheen schijnt zonder dat het scheurt.',
		bulk_room_detail:
			'Dit is de hoofdrijs: de gist produceert gas en het deeg groeit en bouwt smaak op. Houd het afgedekt zodat het oppervlak niet uitdroogt. In een warmere keuken gaat het sneller — het schema houdt al rekening met je kamertemperatuur.',
		bulk_cold_detail:
			'De koelkast vertraagt de rijs enorm, zodat de smaak urenlang opbouwt zonder dat het deeg doorschiet. Het blijft in de kou langzaam rijzen — dat is normaal, en je hoeft er niet naar om te kijken.',
		divide_detail:
			'Snijd het deeg met een deegsteker en vorm van elk stuk een strak, glad bolletje door de randen eronder te vouwen. Strakke bolletjes houden hun vorm en rijzen gelijkmatig. Zet ze met de naad naar beneden, met ruimte om te groeien, en dek ze af.',
		final_proof_detail:
			'De bolletjes ontspannen en zetten een laatste keer op, zodat ze straks uitrekken zonder te scheuren. Ze zijn klaar wanneer ze er kussenzacht uitzien en een zachte por langzaam terugveert.',
		ready_detail:
			'Rek elk bolletje vanuit het midden naar buiten uit en laat de rand ongemoeid, zodat die zijn lucht houdt. Verwarm de oven met steen of staal ruim van tevoren voor — een huisoven heeft 45 tot 60 minuten nodig om op volle temperatuur te komen.',
		final_proof: 'Narijs',
		final_proof_desc:
			'Laat de bolletjes op kamertemperatuur rusten tot ze luchtig en ontspannen zijn.',
		ready: 'Uitrekken en bakken',
		ready_desc: 'Open elk bolletje, beleg het, en in de oven.'
	},
	schedule: {
		heading: 'Schema',
		verbosity_label: 'Stapbeschrijvingen',
		verbosity_descriptive: 'Uitgebreid',
		col_when: 'Wanneer',
		col_step: 'Stap',
		col_duration: 'Duur',
		duration_minutes: '{n} min',
		duration_hours: '{n} u',
		duration_hours_minutes: '{h} u {m} min',
		duration_range: '{low}–{high}',
		source_timing_label: 'Origineel: {duration}',
		icon_active: 'Actieve stap',
		icon_passive: 'Wachttijd',
		window_label: 'Rijsvenster',
		window_in_band: 'Binnen wat dit meel verdraagt',
		window_split_biga: 'Biga {preferment}, dan {dough} deeg',
		window_split_poolish: 'Poolish {preferment}, dan {dough} deeg',
		window_out_of_band: 'Buiten wat dit meel verdraagt',
		window_no_band: 'Dit meel is te zwak voor een koude rijs.',
		window_no_flour: 'Kies een meel om de rijstolerantie te zien.',
		window_overrun:
			'Dit venster zou in het verleden moeten beginnen. Het langste dat nog vóór de baktijd past is {max}.',
		window_ideal: 'Ideaal voor dit meel',
		window_use_ideal: 'Kies ideaal',
		window_limit_label: 'Grens door de tijd ‘Klaar om te bakken’',
		window_start_moved:
			'Dit venster verschuift je start naar een andere dag — {start}. Controleer of je dan tijd hebt.',
		window_capped_by_bake:
			'Tot de baktijd is er ruimte voor {max}. Dit meel verdraagt tot {band} — kies een latere baktijd om dat te benutten.',
		window_started_ago:
			'Dit venster begon {ago} geleden — verschuif de baktijd naar later of kies een korter venster.',
		window_benefit_short:
			'Onder de 12 uur maakt de gist vooral gas. Geef het deeg meer tijd en de enzymen van het meel komen aan bod: zetmeel wordt afgebroken tot suiker en het gluten ontspant.',
		window_benefit_medium:
			'Lang genoeg om de enzymen te laten meetellen. Zetmeel wordt suiker die de smaak verdiept en de korst kleurt, en het gluten ontspant zodat de bol zich moeiteloos laat openen. Lange rijs breekt ook een deel van de fructanen in het meel af — daarom vinden veel mensen dit deeg beter verteerbaar.',
		window_benefit_long:
			'Het uiterste eind qua smaak: langzame rijping bouwt aroma’s op die een korte rijs nooit haalt, het deeg verwerkt zacht, en er is zo weinig gist nodig dat niets naar gist smaakt. Vanaf hier vlakt de winst af en wordt de meelsterkte de grens — daar let de band hierboven op.',
		now: 'Nu'
	},
	quality: {
		step_imperfect: 'Deze stap wijkt af van het natuurlijke schema.',
		flag_night: 'Valt tussen 22:00 en 08:00.',
		flag_cold_bulk_shifted: 'Ingekort om actieve stappen uit de nacht te houden.',
		flag_cold_bulk_clamped_short: 'Het venster dwingt de koelrijs boven de natuurlijke duur.',
		flag_cold_bulk_clamped_long: 'Het venster overschrijdt het 48-uurs-plafond van de koelrijs.',
		flag_preferment_clamped_short:
			'Voordeeg op de 8-uursondergrens; de keuken is warmer dan verwacht.',
		flag_preferment_clamped_long:
			'Voordeeg op het 24-uursplafond; de keuken is kouder dan verwacht.',
		fit_heading: 'beoordeling',
		fit_perfect: 'Schema en recept voldoen aan het hedendaagse Napolitaanse ideaal.',
		fit_aria: '{stars}/5 beoordeling, recept beoordeeld met {stars} van 5 sterren',
		factor_cold_bulk_shifted:
			'Koelrijs met {delta} u ingekort om een nachtelijke stap te vermijden.',
		factor_cold_bulk_clamped_short:
			'Het venster dwingt de koelrijs {delta} u boven de natuurlijke duur.',
		factor_cold_bulk_clamped_long:
			'Het venster vraagt {delta} u meer koelrijs dan het 48-uursplafond toelaat.',
		factor_preferment_clamped_short:
			'Voordeeg {delta} u onder de 8-uursondergrens — in de warme keuken zou het eerder rijp zijn, of het venster heeft het ingekort.',
		factor_preferment_clamped_long:
			'Voordeeg beperkt tot 24 u — {delta} u korter dan de keuken wil.',
		factor_night_step: 'Een actieve stap valt zelfs na verschuiving in de nacht.',
		factor_infeasible: 'Het venster is te kort om het deeg te laten rijzen.',
		factor_hydration_off: 'De hydratatie is {delta}% buiten het hedendaagse bereik 60–80%.',
		factor_salt_off: 'Het zout is {delta}% buiten het AVPN-bereik 2,2–3,75%.',
		factor_ball_weight_off: 'Het bolletjesgewicht is {delta} g buiten het AVPN-bereik 200–280 g.',
		factor_room_temp_off:
			'De keukentemperatuur is {delta} °C buiten het comfortabele bereik 14–30 °C.',
		factor_fridge_temp_off:
			'De koelkasttemperatuur is {delta} °C buiten het bereik 2–8 °C voor koelrijs.',
		factor_flour_window_off: 'Het venster ligt {delta} u buiten de rijstolerantie van het meel.',
		factor_yeast_extreme: 'De berekende gistdosering valt buiten het typische bereik 0,05–1,5%.'
	},
	ingredients: {
		heading: 'Ingrediënten',
		flour: 'Bloem',
		water: 'Water',
		salt: 'Zout',
		oil: 'Olie',
		sugar: 'Suiker',
		fresh_yeast: 'Verse gist',
		instant_yeast: 'Instant gedroogde gist',
		active_dry_yeast: 'Actieve gedroogde gist',
		sourdough_starter: 'Zuurdesem',
		fresh_yeast_inline: 'verse gist',
		sourdough_starter_inline: 'zuurdesem',
		total: 'Totaal deeg',
		scale_hint:
			'Gebruik voor kleine hoeveelheden een weegschaal die tot op 0,01 g nauwkeurig weegt, of weeg tien keer zoveel af en gebruik een tiende.',
		preFerment_heading_biga: 'Biga (voordeeg)',
		preFerment_heading_poolish: 'Poolish (voordeeg)',
		preFerment_help: "De dag ervoor mengen, 's nachts op kamertemperatuur laten rijpen.",
		mainDough_heading: 'Hoofddeeg',
		mainDough_help: 'Op de bakdag samen met het rijpe voordeeg kneden.',
		totals_heading: 'Totaal'
	},
	myRecipes: {
		heading: 'Mijn recepten',
		intro: 'Opgeslagen op dit apparaat — niets verlaat je browser.',
		empty: 'Nog niets opgeslagen — gebruik "Recept opslaan" in het schemamenu.',
		open_link: 'Openen',
		delete_label: 'Verwijderen'
	},
	actions: {
		menu: 'Acties',
		download_ics: '.ics downloaden',
		print: 'Afdrukken / Opslaan als PDF',
		share: 'Deellink kopiëren',
		copied: 'Gekopieerd!',
		copy_failed: 'Kopiëren mislukt — de link staat in de adresbalk.',
		share_help: 'Het recept staat in de URL — wie de link heeft, krijgt hetzelfde deeg.',
		save_recipe: 'Recept opslaan',
		save_recipe_prompt: 'Naam voor dit recept:',
		save_confirm: 'Opslaan',
		cancel: 'Annuleren'
	},
	print: {
		recipe_heading: 'Recept',
		scan_to_open: 'Scan om het recept te openen'
	},
	reminders: {
		menu_item: 'Herinner me op dit apparaat…',
		button: 'Herinner me',
		button_help: 'Krijg op dit apparaat een melding voor elke handmatige stap, op zijn tijd.',
		dialog_heading: 'Stapherinneringen op dit apparaat',
		dialog_intro:
			'Een melding voor elke actieve stap, op het moment zelf, ook als de app dicht is. Op een iPhone moet de app daarvoor op het beginscherm staan.',
		privacy:
			'De titels en tijden van je stappen gaan naar kneadtime.k8s.wlkr.ch, de enige server die Knead Time draait, en worden een dag na het bakken verwijderd, of zodra je de herinneringen uitzet.',
		needs_install:
			'Zet Knead Time via het deelvenster van Safari op het beginscherm en open de app van daaruit — een Safari-tabblad kan geen meldingen ontvangen.',
		unsupported: 'Deze browser kan geen pushmeldingen ontvangen.',
		denied: 'Meldingen voor Knead Time zijn geblokkeerd in de instellingen van deze browser.',
		none_ahead: 'Elke stap van dit plan ligt al achter je — er valt niets meer aan te herinneren.',
		count_one: 'Eén herinnering: {title}, {when}.',
		count_many: '{n} herinneringen, de eerste voor {title}, {when}.',
		set: 'Herinneringen instellen',
		update: 'Herinneringen bijwerken',
		working: 'Bezig met instellen…',
		done: 'Herinneringen ingesteld. Er is een testmelding onderweg.',
		done_no_receipt: 'Herinneringen ingesteld.',
		off: 'Uitzetten',
		off_done: 'Herinneringen uitgezet.',
		lost: 'Deze browser is zijn abonnement kwijtgeraakt — dat gebeurt als het icoon van het beginscherm wordt verwijderd — dus er zijn geen herinneringen ingesteld.',
		close: 'Sluiten',
		error: 'Herinneringen instellen mislukt',
		error_reason: '{error}: {reason}',
		error_permission: 'toestemming is niet gegeven',
		stale: 'De herinneringen op dit apparaat horen bij een eerdere versie van dit plan.',
		receipt_title: 'Herinneringen ingesteld',
		guide: 'Hoe herinneringen werken'
	},
	reset: {
		group: 'Dit apparaat',
		menu_item: 'Dit apparaat resetten…',
		heading: 'Dit apparaat resetten',
		intro:
			'Knead Time vergeet wat het op dit apparaat heeft onthouden en begint weer bij de eerste vraag.',
		goes: 'Vergeten wordt:',
		item_recipe: 'het recept waaraan je werkte',
		item_reminders:
			'de stapherinneringen — de server voor de herinneringen wordt gevraagd het schema van dit apparaat te verwijderen',
		item_view: 'eenvoudig of alle opties',
		item_verbosity: 'korte of uitgebreide stappen',
		item_theme: 'het thema',
		item_language: 'de taal',
		kept: 'Je opgeslagen recepten blijven.',
		permission:
			'De toestemming van de browser om meldingen te tonen blijft zoals ze is: een pagina kan die niet intrekken. Je kunt haar wijzigen in de instellingen van de browser.',
		confirm: 'Resetten',
		working: 'Bezig met resetten…'
	},
	warnings: {
		severity_danger: 'Waarschuwing',
		severity_info: 'Let op',
		stamp_too_short: 'Te kort',
		stamp_night_step: 'Nachtstap',
		stamp_flour_window_long: 'Meel overvraagd',
		stamp_flour_window_short: 'Meel onderbenut',
		stamp_too_cold: 'Frisse keuken',
		stamp_too_warm: 'Warme keuken',
		fix_ready_by: 'Baktijd wijzigen',
		fix_window: 'Rijsvenster wijzigen',
		fix_room_temp: 'Kamertemperatuur wijzigen',
		too_short: 'Niet genoeg tijd. Kies een later moment of accepteer dat het deeg ondergerezen is.',
		too_cold: 'Keuken oogt fris — fermentatie zal traag zijn bij deze temperatuur.',
		too_warm: 'Keuken oogt warm — deeg kan overgaar worden. Houd het in de gaten.',
		yeast_tiny: 'Heel weinig gist — weeg tot op 0,01 g nauwkeurig.',
		yeast_large: 'Ongebruikelijk veel gist — controleer de invoer.',
		flour_window_long:
			'Langer dan deze meelsterkte verdraagt — het gluten kan afbreken voor je bakt.',
		flour_window_short: 'Korter dan dit meel nodig heeft — een zwakker meel doet hetzelfde werk.',
		night_step:
			'Een stap valt nog tussen 22:00 en 08:00. Schuif de baktijd zodat alle taken overdag vallen.'
	},
	footer: {
		about: 'Tijdgestuurde calculator voor Napolitaans pizzadeeg.',
		source: 'Broncode',
		docs: 'Documentatie',
		support: 'Ondersteuning',
		license: '© {year} Jan Welker · Gelicentieerd onder Apache 2.0'
	},
	community: {
		heading: 'Community-recepten',
		intro: 'Share-URLs van andere bakkers. Klik op een rij om het recept te laden.',
		empty: 'Nog geen recepten — wees de eerste die bijdraagt.',
		contribute: {
			before_md: 'Voeg jouw recept toe door ',
			md: 'community.md',
			between: ' te bewerken en een ',
			pr: 'pull request',
			after: ' te openen.'
		},
		col_name: 'Bakker',
		col_date: 'Toegevoegd',
		col_pizzas: 'Pizza’s',
		col_ball: 'Bolletje',
		col_hydration: 'Hydratatie',
		col_salt: 'Zout',
		col_yeast: 'Gist',
		col_temp: 'Kamer',
		col_fridge: 'Koelkast',
		col_preFerment: 'Voordeeg',
		col_open: 'Recept',
		open_link: 'Openen',
		details_label: 'Details'
	},
	pizzerias: {
		heading: '50 Top Pizza-recepten',
		intro:
			'Deegrecepten uit de 50 Top Pizza-gids, gecodeerd voor Knead Time. Open er een en stel de baktijd in.',
		empty: 'Nog geen pizzeria’s.',
		contribute: {
			before_md: 'Ken je het gepubliceerde recept van een pizzaiolo? Voeg het toe aan ',
			md: 'pizzerias.md',
			between: ' en open een ',
			pr: 'pull request',
			after: '.'
		},
		col_pizzeria: 'Pizzeria',
		col_location: 'Plaats',
		place: '{city}, {country}',
		col_rankings: 'Ranglijsten',
		col_pizzas: 'Pizza’s',
		col_ball: 'Bol',
		col_hydration: 'Hydratatie',
		col_salt: 'Zout',
		col_oil: 'Olie',
		col_sugar: 'Suiker',
		col_yeast: 'Gist',
		col_temp: 'Kamer',
		col_fridge: 'Koelkast',
		col_preFerment: 'Voordeeg',
		col_open: 'Recept',
		col_source: 'Bron',
		open_link: 'Openen',
		source_link: 'Bron',
		details_label: 'Details',
		list_italy: 'IT',
		list_world: 'Wereld'
	},
	nav: {
		plan: 'Jouw plan',
		library: 'Recepten',
		adjust: 'Recept bewerken',
		menu: 'Menu',
		back: 'Terug',
		next: 'Volgende',
		see_plan: 'Bekijk het plan',
		skip: 'Direct naar het plan',
		restart: 'Begeleid me',
		progress: 'Vraag {n} van {total}',
		questions: 'Vragen'
	},
	ask: {
		when_question: 'Wanneer ga je eten?',
		when_lede:
			'Elke stap wordt vanaf dit moment teruggerekend, dus dit is het enige waar het echt op aankomt.',
		pizzas_question: 'Hoeveel pizza’s?',
		pizzas_lede: 'Eén deegbol per pizza. Hoe groot ze worden, kies je later.',
		flour_question: 'Welk meel heb je in de kast?',
		flour_lede:
			'De sterkte bepaalt hoe lang het deeg de rijs verdraagt voordat het gluten het begeeft.',
		window_question: 'Hoe lang moet het rijzen?',
		window_lede:
			'Langer smaakt beter, tot waar je meel het nog draagt. In de groene strook voelt deze zak zich thuis.',
		method_question: 'Hoe ga je kneden?',
		method_lede: 'Dit bepaalt hoe lang het kneden duurt en hoe koud je water moet zijn.',
		running_heading: 'Je plan tot nu toe',
		running_start: 'Je begint',
		running_ferment: 'Het rijst',
		running_flour: 'Meel',
		running_steps: '{n} stappen',
		fewer: 'Eén minder',
		more: 'Eén meer'
	},
	plan: {
		heading: 'Jouw plan',
		ready_label: 'Klaar om te bakken',
		batch: '{n} pizza’s van {weight} g',
		edit_hint: 'Elke onderstreepte waarde opent om aan te passen.',
		more_options: 'Meer opties…',
		more_options_label: 'Deeg, gist, temperaturen'
	},
	adjust: {
		heading: 'Recept aanpassen',
		live: 'Zoals het nu staat',
		view_simple: 'Eenvoudig',
		view_all: 'Alle opties',
		group_when: 'Wanneer',
		group_batch: 'Hoeveelheid',
		group_dough: 'Deeg',
		group_leaven: 'Wat het laat rijzen',
		group_proof: 'Waar het rijst',
		done: 'Klaar'
	},
	library: {
		heading: 'Begin met een recept',
		intro: 'Open er een en hij is van jou: verander wat je wilt, het plan volgt.',
		back: 'Terug naar je plan'
	}
};

export const MESSAGES: Record<Locale, Messages> = { en, de, it, fr, nl };

// Whether a string is one of the languages this app ships. Three places asked
// that question — the stored-locale reader, the print route's path parameter,
// and detectLocale below — and each carried its own copy of the cast.
export function isLocale(value: unknown): value is Locale {
	return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

export function detectLocale(navigatorLanguages: readonly string[] | undefined): Locale {
	if (!navigatorLanguages) return 'en';
	for (const raw of navigatorLanguages) {
		const two = raw.toLowerCase().slice(0, 2);
		if (isLocale(two)) return two;
	}
	return 'en';
}
