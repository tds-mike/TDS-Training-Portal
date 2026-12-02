/**
 * TDS Training Portal - Unified Quiz Question Bank
 *
 * Single source of truth for:
 *  - Embedded Module Knowledge Checks on all 10 Shop Technician modules & all 10 Sales modules
 *  - Comprehensive Final Exams & Module Quiz Hubs on /shop/shop_quiz.html and /sales/sales_quiz.html
 */
window.TDS_QUIZ_DATA = {
    shop: {
        portalLabel: 'Shop Technician Portal',
        finalExamUrl: '/shop/shop_quiz.html',
        accentBg: 'bg-blue-600 hover:bg-blue-700 text-white',
        accentBar: 'bg-blue-600',
        accentText: 'text-blue-600',
        modules: [
            {
                id: 'Technician SOP',
                url: 'shop/shop_tech_workflow.html',
                title: 'Technician SOP',
                subtitle: 'Urable workflow, signed approvals, photo documentation, upsells, and handoff QC.',
                cardClass: 'bg-gray-50 hover:bg-gray-100 border-gray-200',
                titleClass: 'text-gray-800',
                questions: [
                    { q: "What is the CRITICAL first step a technician must take before starting any work on a vehicle?", o: ["Start the job timer in Urable", "Gather their tools", "Confirm all approval documents are SIGNED in Urable", "Perform a wash"], a: "Confirm all approval documents are SIGNED in Urable" },
                    { q: "According to the SOP, what are your 'Technician Photos' the ultimate proof of?", o: ["That the car was dirty", "Your skill and the value you provide", "That you completed the job", "That the customer was happy"], a: "Your skill and the value you provide" },
                    { q: "You discover damage on a vehicle that was not noted in the sales inspection. What is the correct procedure?", o: ["Ignore it and continue working", "Fix it yourself without telling anyone", "Stop work, document it with photos in Urable, and immediately notify the Shop Manager", "Tell the customer when they pick up the car"], a: "Stop work, document it with photos in Urable, and immediately notify the Shop Manager" },
                    { q: "During a detail, you realize a service the customer approved (e.g. Level 1 Polish) will not be sufficient to fix the issues you see. What is the technician's responsibility?", o: ["Do the best you can with the approved service", "Upgrade the service for free", "Stop, document the issue with photos/notes in Urable, and notify the sales team of the upsell opportunity", "Tell the customer at pickup that they should have paid for more"], a: "Stop, document the issue with photos/notes in Urable, and notify the sales team of the upsell opportunity" },
                    { q: "What does the 'TDS Signature Finish' entail?", o: ["A quick wipe down", "Cleaning the glass and dressing the tires", "A comprehensive final presentation including sticker, mat, freshener, and thank you card", "Leaving the tools in the car"], a: "A comprehensive final presentation including sticker, mat, freshener, and thank you card" },
                    { q: "Before starting a job, you must review the sales notes to understand what?", o: ["The price of the job", "The customer's specific concerns and priorities", "How long the job should take", "The color of the car"], a: "The customer's specific concerns and priorities" },
                    { q: "When should you press the 'Start' button on your assigned Urable job timer?", o: ["At the end of the day", "Once approvals are confirmed and you are ready to begin the line item", "Before the customer drops off the car", "Only on multi-day jobs"], a: "Once approvals are confirmed and you are ready to begin the line item" },
                    { q: "What is the final action a technician must take in Urable upon completing a job?", o: ["Add more photos", "Check off the last checklist item", "Press the 'Stop' button on their assigned job timer", "Log out of the app"], a: "Press the 'Stop' button on their assigned job timer" }
                ]
            },
            {
                id: 'Safety',
                url: 'shop/shop_safety.html',
                title: 'Safety Guide',
                subtitle: 'PPE matrix, SDS sheets, chemical/electrical hazards, ozone protocol, and shop ergonomics.',
                cardClass: 'bg-red-50 hover:bg-red-100 border-red-200',
                titleClass: 'text-red-700',
                questions: [
                    { q: "What is the #1 trip hazard in the shop environment?", o: ["Floor mats", "Hoses and electrical cords left uncoiled in walkways", "Paint depth gauges", "Microfiber towels"], a: "Hoses and electrical cords left uncoiled in walkways" },
                    { q: "Which sections of a Safety Data Sheet (SDS) are the key sections every technician must know?", o: ["Sections 1, 3, and 5", "Section 2 (Hazard ID), Section 4 (First-Aid), and Section 8 (PPE/Exposure Controls)", "Only the chemical brand name", "Sections 10 through 16"], a: "Section 2 (Hazard ID), Section 4 (First-Aid), and Section 8 (PPE/Exposure Controls)" },
                    { q: "What is the mandatory PPE when applying ceramic coatings or working with strong solvents like Eraser/TarX?", o: ["Gloves only", "Safety glasses only", "Nitrile gloves, safety glasses, and an organic vapor respirator", "Just good ventilation"], a: "Nitrile gloves, safety glasses, and an organic vapor respirator" },
                    { q: "What is the correct procedure for handling a chemical spill on your skin?", o: ["Wipe it with a dry towel", "Ignore it", "Wash the affected area thoroughly with soap and water and remove contaminated clothing", "Spray it with a different chemical"], a: "Wash the affected area thoroughly with soap and water and remove contaminated clothing" },
                    { q: "What must be placed on ANY secondary container (such as a spray bottle) when transferring chemicals?", o: ["Nothing if you recognize the color", "The chemical name and its dilution ratio", "Only the date", "Just the word 'Soap'"], a: "The chemical name and its dilution ratio" },
                    { q: "How should you manage a polisher's electrical cord while working, and what outlet type is required near water?", o: ["Let the cord drag on the wet floor", "Drape the cord over your shoulder and use GFCI-protected outlets", "Tape the cord to the car door", "Use any indoor extension cord"], a: "Drape the cord over your shoulder and use GFCI-protected outlets" },
                    { q: "What is the mandatory ventilation wait time after running an Ozone Generator before anyone enters the vehicle?", o: ["5 minutes", "10 minutes", "A minimum of 30-60 minutes with all doors open", "No waiting is needed once it shuts off"], a: "A minimum of 30-60 minutes with all doors open" },
                    { q: "If you are working on a large truck or SUV and cannot safely reach the roof, what should you do?", o: ["Skip the roof", "Stand on the tires", "Use a sturdy, approved step ladder", "Lean a towel on the door and stand on the door sill"], a: "Use a sturdy, approved step ladder" }
                ]
            },
            {
                id: 'Chemicals',
                url: 'shop/shop_chemicals.html',
                title: 'Chemicals Guide',
                subtitle: 'CARPRO lineup, dilution ratios, alkaline vs. acidic soaps, and safe bottle labeling.',
                cardClass: 'bg-amber-50 hover:bg-amber-100 border-amber-200',
                titleClass: 'text-amber-800',
                questions: [
                    { q: "What is the correct dilution ratio for CARPRO PERL when used on interior plastics?", o: ["1:1 (Tires)", "1:3 (Exterior Trim)", "1:5 (Interior Plastics)", "1:10 (Leather)"], a: "1:5 (Interior Plastics)" },
                    { q: "A vehicle has heavy mineral deposits (water spots). Which CARPRO soap is specifically designed to remove them due to its acidic nature?", o: ["Reset", "Lift", "Hydro2 Foam", "Descale"], a: "Descale" },
                    { q: "What is the primary danger associated with using an Ozone Generator?", o: ["Fire hazard", "It is toxic to humans/pets if inhaled", "Can stain interiors", "Electrical shock"], a: "It is toxic to humans/pets if inhaled" },
                    { q: "You need to clean a greasy engine bay. Which chemical is the most appropriate choice for this task?", o: ["CARPRO Eraser", "CARPRO PERL", "CARPRO MultiX at a strong dilution", "CARPRO Reset"], a: "CARPRO MultiX at a strong dilution" },
                    { q: "Which chemical is mandatory for the final wipe-down before applying any ceramic coating to ensure a pure surface?", o: ["CARPRO Reset", "CARPRO MultiX", "CARPRO Eraser", "CARPRO TarX"], a: "CARPRO Eraser" },
                    { q: "What type of water MUST be used for mixing PPF slip and tack solutions to avoid mineral contamination?", o: ["Tap Water", "Bottled Water", "Distilled Water", "Softened Water"], a: "Distilled Water" },
                    { q: "A customer's car has fine scratches and needs a layer of protection before delivery. Which single CARPRO product is designed as an 'All-in-One' (AIO) that can achieve this?", o: ["CARPRO UltraCut", "CARPRO Reflect", "CARPRO Essence", "CARPRO Fixer"], a: "CARPRO Essence" },
                    { q: "You are cleaning a car with a high-quality ceramic coating. Which soap should you choose for a routine maintenance wash to avoid damaging the coating?", o: ["A strong degreaser", "An acidic wheel cleaner", "A pH-neutral soap like CARPRO Reset", "A wash-and-wax soap"], a: "A pH-neutral soap like CARPRO Reset" },
                    { q: "What is the key difference between an alkaline soap (like Lift) and an acidic soap (like Descale)?", o: ["There is no difference", "Alkaline is for minerals, Acidic is for grease", "Alkaline is effective on organic grime/oils, Acidic is effective on mineral deposits/water spots", "Alkaline is for interiors, Acidic is for exteriors"], a: "Alkaline is effective on organic grime/oils, Acidic is effective on mineral deposits/water spots" },
                    { q: "You grab a spray bottle with no label. What is the correct and safe procedure?", o: ["Smell it to try and identify it", "Assume it's water and use it", "Safely dispose of the unknown chemical and remake the solution in a properly labeled bottle", "Spray a little on the floor to see what it does"], a: "Safely dispose of the unknown chemical and remake the solution in a properly labeled bottle" }
                ]
            },
            {
                id: 'Exterior',
                url: 'shop/shop_exterior.html',
                title: 'Exterior Mastery',
                subtitle: 'Decontamination wash order, wheels-first, two-bucket method, baggie test, and safe drying.',
                cardClass: 'bg-blue-50 hover:bg-blue-100 border-blue-200',
                titleClass: 'text-blue-700',
                questions: [
                    { q: "What is the primary purpose of a Decontamination Wash?", o: ["To make the car shiny", "To remove loose dirt only", "To remove bonded contaminants like iron and tar", "To prepare for a quick wax"], a: "To remove bonded contaminants like iron and tar" },
                    { q: "What is the first area of the car you should always clean during the wash process?", o: ["The roof", "The hood", "The wheels, tires, and fender wells", "The glass"], a: "The wheels, tires, and fender wells" },
                    { q: "What is the purpose of the 'baggie test' during a vehicle inspection?", o: ["To check for dust", "To amplify your sense of touch to feel for bonded surface contaminants", "To see if the paint is wet", "To protect your hand"], a: "To amplify your sense of touch to feel for bonded surface contaminants" },
                    { q: "What is the 'two-bucket method' with grit guards designed to prevent?", o: ["Using too much soap", "The water getting dirty", "Inducing swirl marks and scratches during the contact wash", "Wasting water"], a: "Inducing swirl marks and scratches during the contact wash" },
                    { q: "In what order should a Decontamination Wash be performed?", o: ["Wash, Clay, Iron Remover", "Iron Remover, Clay, Wash", "Wash, Iron Remover, Clay", "Clay, Wash, Iron Remover"], a: "Wash, Iron Remover, Clay" },
                    { q: "Why do we foam the vehicle with CARPRO Lift before making physical contact with a wash mitt?", o: ["Only to look impressive", "To soften and lift loose organic grime and traffic film so it rinses away safely before touching the paint", "To strip clear coat", "To replace rinsing"], a: "To soften and lift loose organic grime and traffic film so it rinses away safely before touching the paint" },
                    { q: "Which pressure washer nozzle tip is appropriate for safely rinsing automotive paint?", o: ["0-degree red pinpoint tip", "15-degree yellow tip", "40-degree white fan tip", "Turbo rotary concrete tip"], a: "40-degree white fan tip" },
                    { q: "What is the safest way to eliminate trapped water from mirrors, emblems, and trim crevices before final drying?", o: ["Drive the car around the block", "Blow out crevices with compressed air or a blower, then towel dry with a drying aid", "Let tap water air-dry in the sun", "Scrub crevices with a dry cotton rag"], a: "Blow out crevices with compressed air or a blower, then towel dry with a drying aid" }
                ]
            },
            {
                id: 'Paint Correction',
                url: 'shop/shop_paint_correction.html',
                title: 'Paint Correction',
                subtitle: 'PDG thickness readings, test spots, pad/compound pairings, taping trim, and finishing.',
                cardClass: 'bg-cyan-50 hover:bg-cyan-100 border-cyan-200',
                titleClass: 'text-cyan-700',
                questions: [
                    { q: "A Paint Depth Gauge (PDG) reads 85µm on a panel. What is the safest course of action?", o: ["Perform wetsanding", "Perform heavy two-step compounding", "Do NOT compound — limit to light gloss enhancement only or proceed with extreme caution", "Ignore the reading"], a: "Do NOT compound — limit to light gloss enhancement only or proceed with extreme caution" },
                    { q: "What does a PDG reading over 160µm or wildly inconsistent readings across a panel typically indicate?", o: ["Extra-strong factory clear coat", "A previous repaint or bodywork on that panel", "The gauge battery is dead", "Clean paint"], a: "A previous repaint or bodywork on that panel" },
                    { q: "What is the mandatory step before polishing an entire vehicle to validate your pad and product combination?", o: ["Polish the roof first at maximum speed", "Perform a 2'x2' test spot on a flat panel", "Skip straight to compounding with wool", "Wash only the hood"], a: "Perform a 2'x2' test spot on a flat panel" },
                    { q: "Why is taping off unpainted plastic trim, rubber seals, and emblems mandatory before machine polishing?", o: ["To make the car look colorful", "Compound and polish residue can permanently stain porous trim and seals", "To hold the trim onto the car", "It is only optional"], a: "Compound and polish residue can permanently stain porous trim and seals" },
                    { q: "Which pad and product combination is recommended for heavy defect removal (Level 3 Compounding)?", o: ["White foam pad + CARPRO Essence", "Microfiber or Wool pad + CARPRO UltraCut", "Soft wash mitt + CARPRO Reset", "Orange foam pad + water"], a: "Microfiber or Wool pad + CARPRO UltraCut" },
                    { q: "When performing a Level 3 Two-Step Correction, what is the purpose of the second (polishing) step with CARPRO Reflect?", o: ["To remove deep scratches", "To add a layer of wax", "To remove compounding haze and refine the finish to deep, swirl-free gloss", "To clean the paint"], a: "To remove compounding haze and refine the finish to deep, swirl-free gloss" },
                    { q: "Which CARPRO product is our versatile one-step polish/compound paired with an Orange Foam Pad for medium swirl removal?", o: ["CARPRO Fixer", "CARPRO Lift", "CARPRO PERL", "CARPRO Release"], a: "CARPRO Fixer" },
                    { q: "You've finished polishing a panel. What is the mandatory next step before applying a ceramic coating?", o: ["Wipe it with a dry towel", "Rinse it with water", "Perform a thorough wipe-down with CARPRO Eraser to strip polishing oils", "Let it air dry for an hour"], a: "Perform a thorough wipe-down with CARPRO Eraser to strip polishing oils" }
                ]
            },
            {
                id: 'Ceramic Coatings',
                url: 'shop/shop_ceramic_coating.html',
                title: 'Ceramic Coatings',
                subtitle: 'Bay temp, Eraser prep, 2x2 cross-hatch, rainbow flash, 2-towel leveling, high spots, and curing.',
                cardClass: 'bg-sky-50 hover:bg-sky-100 border-sky-200',
                titleClass: 'text-sky-700',
                questions: [
                    { q: "What is the ideal bay temperature range for applying a ceramic coating?", o: ["40-55°F", "60-80°F (15-27°C)", "85-100°F", "Temperature does not matter"], a: "60-80°F (15-27°C)" },
                    { q: "What is the visual cue that a ceramic coating is ready to be leveled (wiped off)?", o: ["It turns white", "It creates a 'rainbow' or 'oil slick' flash effect", "It becomes sticky", "It disappears completely"], a: "It creates a 'rainbow' or 'oil slick' flash effect" },
                    { q: "How large of a section should you work on at a time when applying a ceramic coating?", o: ["An entire side of the car", "A full hood at once", "Small, manageable 2'x2' sections", "One square inch at a time"], a: "Small, manageable 2'x2' sections" },
                    { q: "Which application pattern ensures complete, even ceramic coating coverage?", o: ["Circular wax motions", "Single vertical passes only", "Cross-hatch pattern (up/down, then left/right)", "Random zig-zags"], a: "Cross-hatch pattern (up/down, then left/right)" },
                    { q: "What is the purpose of the two-towel removal technique after a coating flashes?", o: ["Both towels apply more product", "Towel 1 (short-nap) levels the coating; Towel 2 (plush) performs the final streak-free buff", "Towel 1 dries water; Towel 2 adds wax", "To save time by using both hands at once"], a: "Towel 1 (short-nap) levels the coating; Towel 2 (plush) performs the final streak-free buff" },
                    { q: "Which CARPRO coating is our top-tier nano-diamond infused coating for maximum scratch resistance?", o: ["CQUARTZ Lite", "CQUARTZ SiC", "DQUARTZ Professional", "CARPRO Release"], a: "DQUARTZ Professional" },
                    { q: "What should you apply if a freshly coated vehicle MUST be delivered before completing a full 24-hour dry cure?", o: ["CARPRO Eraser", "CARPRO Release", "CARPRO IronX", "Standard carnauba paste wax"], a: "CARPRO Release" },
                    { q: "How do you fix a ceramic coating high spot if you catch it within minutes of application?", o: ["Immediately sand it with 3000 grit", "Re-apply a small amount of coating to reactivate the solvents, then level and buff it off cleanly", "Spray glass cleaner on it", "Leave it alone until it cures"], a: "Re-apply a small amount of coating to reactivate the solvents, then level and buff it off cleanly" },
                    { q: "What is the correct procedure if you discover a fully cured ceramic coating high spot the next day?", o: ["Apply more coating over it", "Wash the car again", "Polish it off with a machine polisher (e.g. CARPRO Reflect) and re-coat the spot", "Wipe it with a wet towel"], a: "Polish it off with a machine polisher (e.g. CARPRO Reflect) and re-coat the spot" },
                    { q: "According to the handoff script, how long must the customer wait before washing their newly ceramic-coated vehicle?", o: ["24 hours", "3 days", "At least 7 days", "30 days"], a: "At least 7 days" }
                ]
            },
            {
                id: 'Interior',
                url: 'shop/shop_interior.html',
                title: 'Interior Restoration',
                subtitle: 'Air purge, Loop method, Alcantara/perforated leather care, stains, screens, and odor removal.',
                cardClass: 'bg-green-50 hover:bg-green-100 border-green-200',
                titleClass: 'text-green-700',
                questions: [
                    { q: "What is the first step in the 'Full Interior Restoration' workflow after removing all personal items?", o: ["Vacuuming", "Shampooing carpets", "The 'Back-to-Front' Air Purge", "Cleaning the glass"], a: "The 'Back-to-Front' Air Purge" },
                    { q: "You encounter Alcantara seats. Which product is strictly forbidden for cleaning them?", o: ["A dedicated Alcantara cleaner", "A soft brush", "A degreaser or harsh APC", "A damp microfiber towel"], a: "A degreaser or harsh APC" },
                    { q: "When cleaning perforated leather, what is the correct technique to avoid clogging the holes?", o: ["Spray cleaner directly onto the seat", "Use a pressure washer", "Spray cleaner onto your brush or towel first", "Avoid cleaning it"], a: "Spray cleaner onto your brush or towel first" },
                    { q: "Which of these is NOT part of the 'TDS Signature Finish'?", o: ["Applying a TDS sticker to the door jamb", "Placing a paper floor mat on the driver's side", "Leaving the invoice on the passenger seat", "Hanging a TDS air freshener"], a: "Leaving the invoice on the passenger seat" },
                    { q: "You have a vehicle with a severe smoke odor. What is the required process?", o: ["Spray extra air freshener", "A deep cleaning of all surfaces followed by a separate Ozone Generator treatment", "Only use the Ozone Generator", "Only perform a deep cleaning"], a: "A deep cleaning of all surfaces followed by a separate Ozone Generator treatment" },
                    { q: "What is the safest and most effective tool for removing embedded pet hair from carpets?", o: ["A vacuum cleaner only", "A stiff bristle brush", "A rubber pet hair brush or stone", "Duct tape"], a: "A rubber pet hair brush or stone" },
                    { q: "What is the 'Loop' method in an interior detail and why is it important?", o: ["Cleaning in circles to save time", "Working around the car in a systematic circle (e.g., driver's side, rear, passenger's side) to avoid re-contaminating clean areas", "A special type of vacuum", "The shape of the extractor hose"], a: "Working around the car in a systematic circle (e.g., driver's side, rear, passenger's side) to avoid re-contaminating clean areas" },
                    { q: "A customer has a coffee stain on a fabric seat. What is the correct first step?", o: ["Immediately use the hot water extractor", "Blot the stain with a gentle cleaner on a towel; do not scrub", "Scrub the stain aggressively with a stiff brush", "Pour water on it"], a: "Blot the stain with a gentle cleaner on a towel; do not scrub" },
                    { q: "How should you clean a sensitive piano black trim piece or a navigation screen?", o: ["With a paper towel and glass cleaner", "With a plush microfiber towel and a dedicated interior quick detailer like CARPRO InnerQD", "With a degreaser", "With a wet scrub pad"], a: "With a plush microfiber towel and a dedicated interior quick detailer like CARPRO InnerQD" },
                    { q: "Why is it important to clean the headliner first during an interior detail?", o: ["It's the easiest part", "So any dirt or drips fall down onto surfaces that haven't been cleaned yet", "It's the least important part", "It doesn't matter what order you clean in"], a: "So any dirt or drips fall down onto surfaces that haven't been cleaned yet" }
                ]
            },
            {
                id: 'Tint',
                url: 'shop/shop_tint.html',
                title: 'Window Tinting',
                subtitle: 'Plotter cutting, flushing seals, Snap-Shrink & H-Pattern, ceramic shrinking, and curing.',
                cardClass: 'bg-purple-50 hover:bg-purple-100 border-purple-200',
                titleClass: 'text-purple-700',
                questions: [
                    { q: "What is the TDS Standard for an installation with a visible crease or several specs of debris?", o: ["Offer a discount", "Ignore it", "When in doubt, redo it", "Try to hide it"], a: "When in doubt, redo it" },
                    { q: "What is the critical aftercare instruction for every window tint customer?", o: ["Don't wash the car for a week", "Avoid direct sunlight", "Do not roll down the windows for 3-5 days", "Apply wax to the tint"], a: "Do not roll down the windows for 3-5 days" },
                    { q: "What is the primary, faster method taught for shrinking film on side windows?", o: ["Traditional Shrink", "Snap-Shrink", "Dry Shrink", "No-Shrink method"], a: "Snap-Shrink" },
                    { q: "Which type of tint film requires more heat and time to shrink properly due to its thickness and density?", o: ["Dyed Film", "Carbon Film", "Ceramic Film", "All films shrink the same"], a: "Ceramic Film" },
                    { q: "What is the purpose of 'flushing the seals' during glass prep?", o: ["To lubricate the rubber", "To force water and hidden debris out from the edges", "To cool down the glass", "To make the film stick better"], a: "To force water and hidden debris out from the edges" },
                    { q: "You are shrinking a rear windshield and you get a large 'finger' that won't lay down. What is the most likely cause?", o: ["Not enough heat", "Too much heat in one spot, causing the film to over-shrink", "The glass is too clean", "The slip solution is too strong"], a: "Too much heat in one spot, causing the film to over-shrink" },
                    { q: "Why is it important to use a high-quality, ammonia-free glass cleaner on tinted windows?", o: ["Ammonia can break down the film's adhesive and cause bubbling or peeling", "Ammonia makes the glass too slick", "It doesn't matter what cleaner you use", "Ammonia can stain the dot matrix"], a: "Ammonia can break down the film's adhesive and cause bubbling or peeling" },
                    { q: "The 'H-Pattern' is the foundational technique for shrinking what type of glass?", o: ["Side windows", "Quarter glass", "Large, curved glass like rear windshields", "Sunroofs"], a: "Large, curved glass like rear windshields" },
                    { q: "A customer sees small water pockets or a hazy look a day after installation. What should you tell them?", o: ["The tint job is ruined and needs to be redone", "This is normal; the moisture will evaporate through the film as it cures over the next few days", "They should park the car in a cold garage", "They should try to squeegee it out themselves"], a: "This is normal; the moisture will evaporate through the film as it cures over the next few days" },
                    { q: "What is the primary reason we use a plotter to cut tint patterns?", o: ["It uses more film", "It's slower but more accurate", "It ensures precision and safety by not taking a blade to the vehicle's glass", "It's the only way to cut ceramic film"], a: "It ensures precision and safety by not taking a blade to the vehicle's glass" }
                ]
            },
            {
                id: 'PPF',
                url: 'shop/shop_ppf.html',
                title: 'PPF Installation',
                subtitle: 'Prep protocol, Float-Anchor-Squeegee, stretch limits, wrapped edges, trimming, and curing.',
                cardClass: 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200',
                titleClass: 'text-indigo-700',
                questions: [
                    { q: "What is the audible sound a technician should listen for when trimming PPF with a blade?", o: ["A loud pop", "A tearing sound", "An audible 'squeak'", "Silence"], a: "An audible 'squeak'" },
                    { q: "When is it appropriate to use an adhesive promoter like ProBond?", o: ["On all installations", "Never", "As a last resort on extremely difficult areas", "To make the film easier to remove"], a: "As a last resort on extremely difficult areas" },
                    { q: "What is the purpose of wrapping edges during a PPF installation?", o: ["To use more film", "To make it easier to remove", "To create a cleaner, virtually invisible look", "To trap moisture"], a: "To create a cleaner, virtually invisible look" },
                    { q: "The 'Float, Anchor, and Squeegee' is the universal technique for what?", o: ["Washing a car", "Applying PPF", "Applying a ceramic coating", "Cleaning interiors"], a: "Applying PPF" },
                    { q: "What is the first step in the 'Non-Negotiable Prep Protocol' for PPF?", o: ["A Level 1 Polish", "Final Eraser wipe-down", "A Surgical Decontamination Wash", "Hardware removal"], a: "A Surgical Decontamination Wash" },
                    { q: "You have an air bubble under the film after squeegeeing. What is the correct way to remove it?", o: ["Leave it and hope it goes away", "Use a sharp blade to pop it", "Lift the film carefully, re-spray slip solution, and re-squeegee the area", "Heat it with a torch"], a: "Lift the film carefully, re-spray slip solution, and re-squeegee the area" },
                    { q: "What is the maximum percentage you should generally stretch PPF to avoid distorting the adhesive and top coat?", o: ["5%", "10-15%", "25%", "50%"], a: "10-15%" },
                    { q: "You see 'silvering' (tiny moisture pockets) under the film after installation. What should you do?", o: ["Immediately rip the film off", "Re-squeegee the area with firm pressure and know that most small spots will evaporate during curing", "Add more slip solution", "It's a permanent flaw"], a: "Re-squeegee the area with firm pressure and know that most small spots will evaporate during curing" },
                    { q: "What is the primary difference between a 'heat-activated' and 'instant' self-healing top coat?", o: ["One is glossy, one is matte", "Heat-activated requires sun or a heat gun to fix scratches, while instant self-heals at room temperature", "Instant self-healing is only for colored films", "There is no difference"], a: "Heat-activated requires sun or a heat gun to fix scratches, while instant self-heals at room temperature" },
                    { q: "A customer must not do what for the first week after a PPF installation?", o: ["Drive the car", "Park in the sun", "Use a high-pressure washer on the film's edges", "Look at the film too closely"], a: "Use a high-pressure washer on the film's edges" }
                ]
            },
            {
                id: 'Vinyl Wrapping',
                url: 'shop/shop_vinyl_wrapping.html',
                title: 'Vinyl Wrapping',
                subtitle: 'Cast vs. Calendered film, 70% IPA prep, glassing out, knifeless tape, and 180-200°F post-heating.',
                cardClass: 'bg-teal-50 hover:bg-teal-100 border-teal-200',
                titleClass: 'text-teal-700',
                questions: [
                    { q: "Why does TDS exclusively use Cast vinyl films (3M, Avery, KPMF) instead of Calendered vinyl?", o: ["Cast film is cheaper", "Cast film has no memory and won't shrink back, peel, or crack over time", "Calendered film is only available in gloss", "Cast film does not require prep"], a: "Cast film has no memory and won't shrink back, peel, or crack over time" },
                    { q: "What is the mandatory final surface cleaner used on panels, edges, and seams right before applying vinyl?", o: ["Window cleaner", "70% Isopropyl Alcohol (IPA)", "Soap and water", "Tire dressing"], a: "70% Isopropyl Alcohol (IPA)" },
                    { q: "What does 'glassing out' the vinyl mean during installation?", o: ["Cleaning the windows first", "Creating even tension from your anchor point so the vinyl floats smoothly over the panel like a pane of glass", "Heating the vinyl until it melts glossy", "Applying ceramic coating over the vinyl"], a: "Creating even tension from your anchor point so the vinyl floats smoothly over the panel like a pane of glass" },
                    { q: "At what angle should you hold a buffered squeegee while laying down vinyl?", o: ["90 degrees straight up", "45-degree angle with firm, overlapping strokes", "Flat parallel to the panel", "Angle does not matter"], a: "45-degree angle with firm, overlapping strokes" },
                    { q: "What is the critical post-heating temperature range required for every edge and stretched area of a vinyl wrap?", o: ["100-120°F", "140-150°F", "180-200°F (82-93°C), verified with an IR thermometer", "300°F until the film smokes"], a: "180-200°F (82-93°C), verified with an IR thermometer" },
                    { q: "Why is post-heating mandatory on edges and recessed/stretched areas?", o: ["To make the color darker", "It kills the film's memory and locks it into its new shape so it won't lift or peel", "To dry out soap underneath", "To make the vinyl easier to peel off later"], a: "It kills the film's memory and locks it into its new shape so it won't lift or peel" },
                    { q: "How should you handle Adhesive Promoter (Primer 94) on a vinyl wrap?", o: ["Coat the entire vehicle with it", "Use it sparingly as a last resort on extreme recessed areas", "Mix it with IPA", "Use it on all flat hood panels"], a: "Use it sparingly as a last resort on extreme recessed areas" },
                    { q: "What tool allows you to create clean, blade-free seams and edges without risking paint cuts?", o: ["A razor scraper", "3M Knifeless Tape", "A heat gun", "Wrap magnets"], a: "3M Knifeless Tape" },
                    { q: "What is the correct technique to fix a wrinkle or bubble during vinyl application?", o: ["Slice it open with a blade immediately", "Squeegee harder until it flattens", "Gently lift the vinyl past the wrinkle, apply light heat to relax it, and re-apply with even tension", "Cover it with a patch of vinyl"], a: "Gently lift the vinyl past the wrinkle, apply light heat to relax it, and re-apply with even tension" },
                    { q: "What are the key curing and washing instructions to share with a vinyl wrap customer at handoff?", o: ["Run it through a brush car wash immediately", "Keep out of rain for 48 hours if possible, do not wash for at least one week, and hand wash only thereafter", "Pressure wash the edges daily", "No curing time is needed"], a: "Keep out of rain for 48 hours if possible, do not wash for at least one week, and hand wash only thereafter" }
                ]
            }
        ]
    },

    sales: {
        portalLabel: 'Sales Team Portal',
        finalExamUrl: '/sales/sales_quiz.html',
        accentBg: 'bg-amber-500 hover:bg-amber-600 text-gray-900',
        accentBar: 'bg-amber-500',
        accentText: 'text-amber-600',
        modules: [
            {
                id: 'Sales Process',
                url: 'sales/sales_techniques.html',
                title: 'The TDS Sales Process',
                subtitle: 'Diagnose-Educate-Recommend philosophy, follow-up cadence, mid-service updates, and upselling.',
                cardClass: 'bg-amber-50 hover:bg-amber-100 border-amber-200',
                titleClass: 'text-amber-800',
                questions: [
                    { q: "What are the three core pillars of the TDS Master Sales Framework?", o: ["Quote, Discount, Close", "Diagnose, Educate, Recommend", "Email, Text, Wait", "Pitch, Push, Follow-Up"], a: "Diagnose, Educate, Recommend" },
                    { q: "According to the TDS Sales Process, what is the first action in the follow-up cadence for a new lead?", o: ["Send an email", "Send a text", "Call first, then immediately send a text if no answer", "Wait for them to call back"], a: "Call first, then immediately send a text if no answer" },
                    { q: "The 'Bodyguard and the Raincoat' is an analogy used to explain the difference between which two services?", o: ["Tint and PPF", "PPF and Ceramic Coatings", "Waxes and Sealants", "Interior and Exterior Detailing"], a: "PPF and Ceramic Coatings" },
                    { q: "What is the primary goal of sending a mid-service progress update with a 50/50 photo?", o: ["To show the customer you are working", "To build excitement and visually demonstrate the value of the service", "To ask for final payment early", "To fulfill a contractual obligation"], a: "To build excitement and visually demonstrate the value of the service" },
                    { q: "A technician finds an upsell opportunity (e.g., heavy swirls). What is the salesperson's role?", o: ["To ignore it", "To tell the technician to just fix it", "To use the technician's photos/notes to contact the customer and get approval for the additional work", "To add it to the bill without telling the customer"], a: "To use the technician's photos/notes to contact the customer and get approval for the additional work" },
                    { q: "The 'What to Expect' email serves what purpose?", o: ["To confirm the price", "To build anticipation and reinforce their decision to choose us before the appointment", "To send them the final bill", "To ask for a deposit"], a: "To build anticipation and reinforce their decision to choose us before the appointment" },
                    { q: "After a major service, when is a personal follow-up call or text recommended?", o: ["The same hour", "3-7 days after pickup", "Six months later", "Never, rely only on automated texts"], a: "3-7 days after pickup" },
                    { q: "What is the purpose of the 'TDS Welcome Packet'?", o: ["It's the final invoice", "It provides a professional, tangible takeaway for the customer that reinforces value", "It's for internal use only", "It's a discount coupon"], a: "It provides a professional, tangible takeaway for the customer that reinforces value" }
                ]
            },
            {
                id: 'NEPQ Framework',
                url: 'sales/sales_nepq_framework.html',
                title: 'The NEPQ Framework',
                subtitle: 'Connecting, Situation, Problem Awareness, Solution, Consequence, Qualifying, Transition & Committing.',
                cardClass: 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200',
                titleClass: 'text-indigo-700',
                questions: [
                    { q: "What is the primary goal of the NEPQ framework?", o: ["To give a price quickly", "To help the customer discover their own problems and persuade themselves our service is the solution", "To list all product features", "To close the sale as fast as possible"], a: "To help the customer discover their own problems and persuade themselves our service is the solution" },
                    { q: "A customer asks for a price on a 'good wax'. You ask, 'What was it about getting a wax that you were hoping to achieve?' This is what kind of question?", o: ["Situation Question", "Connecting Question", "Committing Question", "Consequence Question"], a: "Connecting Question" },
                    { q: "Asking 'How do you typically use the vehicle — highway commuter or weekend car?' is an example of which NEPQ stage?", o: ["Situation Question", "Consequence Question", "Transition Question", "Committing Question"], a: "Situation Question" },
                    { q: "A customer says 'I'm frustrated with how quickly my new black car shows swirls and dirt.' This was uncovered by which type of NEPQ question?", o: ["Situation", "Problem Awareness", "Transition", "Connecting"], a: "Problem Awareness" },
                    { q: "The question 'What happens if you don't do anything to protect the front end over the next year of highway driving?' is an example of which NEPQ step?", o: ["Solution Awareness", "Qualifying", "Consequence", "Transition"], a: "Consequence" },
                    { q: "Which NEPQ question helps you determine how important it is for the client to solve their problem right now?", o: ["Situation Question", "Problem Awareness Question", "Qualifying Question", "Connecting Question"], a: "Qualifying Question" },
                    { q: "The statement 'Based on what you've told me, it sounds like our Full Front PPF package is the right fit. Does that feel like the answer for you?' is a...", o: ["Connecting Question", "Consequence Question", "Problem Awareness Question", "Transition Question"], a: "Transition Question" },
                    { q: "What is the purpose of a 'Committing Question' at the end of a consultation?", o: ["To ask about their budget", "To secure a commitment for the next logical step (scheduling, deposit, or follow-up)", "To ask more about their problem", "To talk about the weather"], a: "To secure a commitment for the next logical step (scheduling, deposit, or follow-up)" }
                ]
            },
            {
                id: 'Sales Scripts',
                url: 'sales/sales_scripts.html',
                title: 'Sales Scripts & Dialogues',
                subtitle: 'Phone intros, call-then-text strategy, "just give me a price" pivot, and in-person walkthroughs.',
                cardClass: 'bg-purple-50 hover:bg-purple-100 border-purple-200',
                titleClass: 'text-purple-700',
                questions: [
                    { q: "What is the primary objective of the initial phone call with a new high-value lead?", o: ["To sell the most expensive package over the phone", "To read every price off a sheet", "To use NEPQ to build enough value and trust to schedule an in-person consultation", "To end the call in under 30 seconds"], a: "To use NEPQ to build enough value and trust to schedule an in-person consultation" },
                    { q: "How should sales scripts be delivered to build maximum trust?", o: ["Read word-for-word like a teleprompter", "Internalized as a framework and delivered in a natural, curious, empathetic tone", "Spoken as fast as possible", "Sent only by email"], a: "Internalized as a framework and delivered in a natural, curious, empathetic tone" },
                    { q: "When a lead doesn't answer your outbound call, what is the recommended strategy?", o: ["Hang up and try next week", "Leave a professional voicemail and immediately send a short, low-pressure SMS", "Only send an email", "Call 5 times in a row"], a: "Leave a professional voicemail and immediately send a short, low-pressure SMS" },
                    { q: "When a customer says 'Just give me a price,' what is the correct NEPQ-based script pivot?", o: ["Give them the highest price", "Refuse to give a price", "Acknowledge their request, then pivot back to diagnosis to ensure you recommend the right solution", "Give them the lowest price to get them in the door"], a: "Acknowledge their request, then pivot back to diagnosis to ensure you recommend the right solution" },
                    { q: "During an in-person vehicle assessment, which diagnostic tools transform you from a salesperson into a technical expert?", o: ["A brochure and a pen", "An inspection light (to show swirls) and a paint depth gauge (to measure clear coat)", "A pressure washer", "Only your phone calculator"], a: "An inspection light (to show swirls) and a paint depth gauge (to measure clear coat)" },
                    { q: "When someone calls about window tint, what connecting question helps you quickly steer them toward Carbon vs. Ceramic?", o: ["'What color is your car?'", "'Are you looking for tint more for privacy, heat rejection, or sleek appearance?'", "'Do you want the cheapest tint?'", "'Have you called other shops?'"], a: "'Are you looking for tint more for privacy, heat rejection, or sleek appearance?'" },
                    { q: "What is the purpose of extracting direct 'yes' confirmation questions during a consultation?", o: ["To rush the customer", "To confirm the customer's priorities and build natural momentum toward the recommendation", "To avoid showing them the vehicle", "To hide pricing"], a: "To confirm the customer's priorities and build natural momentum toward the recommendation" },
                    { q: "In the standard phone introduction, what three core specialties should you mention immediately after greeting the caller?", o: ["Oil changes, brakes, and tires", "PPF, window tint, and ceramic coatings", "Auto body, mechanical, and towing", "Quick washes and vacuums"], a: "PPF, window tint, and ceramic coatings" }
                ]
            },
            {
                id: 'Sales SOP',
                url: 'sales/sales_sop.html',
                title: 'Sales SOP & Checklists',
                subtitle: 'Deposits, Urable onboarding, digital inspection signatures, maintenance sales, and referral cards.',
                cardClass: 'bg-gray-50 hover:bg-gray-100 border-gray-200',
                titleClass: 'text-gray-800',
                questions: [
                    { q: "What is the minimum deposit required to secure an appointment?", o: ["10%", "25%", "50%", "100%"], a: "50%" },
                    { q: "A customer drops off their car. What is the first and most critical action you must take WITH them before they leave?", o: ["Take their keys and park the car", "Create/convert an invoice in Urable and perform a full digital inspection for their signature", "Ask them to wait inside", "Immediately start the work"], a: "Create/convert an invoice in Urable and perform a full digital inspection for their signature" },
                    { q: "Why is it critical to get a customer signature on the digital inspection in Urable?", o: ["It's just a formality", "It protects the shop by creating an agreed-upon record of the vehicle's pre-existing condition", "It allows you to start the work timer", "It's required by law to have a digital signature"], a: "It protects the shop by creating an agreed-upon record of the vehicle's pre-existing condition" },
                    { q: "During vehicle handoff, what should you give the customer to reinforce the referral program?", o: ["A verbal mention only", "3 physical referral cards, instructing them to write their name on the back to receive service credit", "A blank business card", "Nothing — wait for an email"], a: "3 physical referral cards, instructing them to write their name on the back to receive service credit" },
                    { q: "What should you tell the customer at handoff regarding online reviews?", o: ["Never mention reviews", "Inform them that an automated review link will be sent from Urable in 24 hours and we'd love feedback with photos", "Ask them to write a review on paper", "Offer them cash for a 5-star review"], a: "Inform them that an automated review link will be sent from Urable in 24 hours and we'd love feedback with photos" },
                    { q: "Which maintenance product should you proactively recommend at handoff after a coating or detail?", o: ["Dish soap", "The TDS Washbox or official CARPRO maintenance products", "Automatic car wash passes", "Household window cleaner"], a: "The TDS Washbox or official CARPRO maintenance products" },
                    { q: "What three vehicle details must be accurately entered in Urable during onboarding?", o: ["Color, tire size, and stereo brand", "VIN, License Plate, and Mileage", "Only the make and model", "Customer's favorite color and birthday"], a: "VIN, License Plate, and Mileage" },
                    { q: "What is the best time to offer booking the customer's first Maintenance Wash?", o: ["Wait a year until they call", "Proactively at vehicle handoff while they are thrilled with the finished result", "Never — let them wash it anywhere", "Only during winter"], a: "Proactively at vehicle handoff while they are thrilled with the finished result" }
                ]
            },
            {
                id: 'Objection Handling',
                url: 'sales/sales_objection_handling.html',
                title: 'Diffusing Objections',
                subtitle: 'Clarify-Discuss-Diffuse formula, price reframing, spouse concerns, and competitor quotes.',
                cardClass: 'bg-red-50 hover:bg-red-100 border-red-200',
                titleClass: 'text-red-700',
                questions: [
                    { q: "When a customer says, 'I'll call you back,' what is often the hidden objection?", o: ["They are too busy", "They lost interest", "Price or the need to speak with a spouse", "They don't like the service"], a: "Price or the need to speak with a spouse" },
                    { q: "A customer objects to the price of a ceramic coating. What is the most effective response?", o: ["Immediately offer a discount", "Explain the cost is high due to the product", "Agree that it's expensive", "Re-frame the value by comparing it to the cost of neglect and mention financing"], a: "Re-frame the value by comparing it to the cost of neglect and mention financing" },
                    { q: "What is the first step in the 3-step formula for diffusing concerns?", o: ["Discuss", "Diffuse", "Clarify", "Close"], a: "Clarify" },
                    { q: "A customer says, 'My car is brand new, it doesn't need paint correction.' How should you respond?", o: ["Agree with them", "Use an inspection light to educate them on the swirls/defects that come from the dealership", "Say all new cars need it", "Offer a discount on the correction"], a: "Use an inspection light to educate them on the swirls/defects that come from the dealership" },
                    { q: "What is the core 'mindset' for handling objections?", o: ["An objection is a rejection", "An objection is a request for more information and a sign of engagement", "An objection is an insult", "An objection means the sale is lost"], a: "An objection is a request for more information and a sign of engagement" },
                    { q: "A customer says 'I need to talk to my spouse.' What is the best way to handle this?", o: ["Tell them to call you back after they talk", "Offer a 'take-it-or-leave-it' deal", "Ask what their spouse's main concern will likely be so you can arm them with information", "Pressure them to make the decision themselves"], a: "Ask what their spouse's main concern will likely be so you can arm them with information" },
                    { q: "The 'Diffuse' step of the 3-step formula involves what?", o: ["Arguing with the customer", "Lowering the price", "Asking questions that help the customer overcome their own concern", "Ending the conversation"], a: "Asking questions that help the customer overcome their own concern" },
                    { q: "A customer says 'I can get it cheaper at another shop.' What is the best way to re-frame value?", o: ["Match the price", "Say the other shop is bad", "Question the quality of the film, the skill of the installers, and the warranty at the other shop", "Tell them to go there instead"], a: "Question the quality of the film, the skill of the installers, and the warranty at the other shop" },
                    { q: "What is the purpose of paraphrasing a customer's concern back to them?", o: ["To stall for time", "To show them you were listening and to confirm you understand their actual concern", "To make them repeat themselves", "To start an argument"], a: "To show them you were listening and to confirm you understand their actual concern" },
                    { q: "If a customer is concerned about the price, what is often the best solution to offer that maintains the value of the service?", o: ["A significant discount", "Financing options", "A lower quality product", "A shorter warranty"], a: "Financing options" }
                ]
            },
            {
                id: 'Tint',
                url: 'sales/sales_tint.html',
                title: 'Selling Window Tint',
                subtitle: 'Carbon vs. Ceramic, TSER heat rejection, heat lamp demo, CT VLT laws, and windshield upsells.',
                cardClass: 'bg-purple-50 hover:bg-purple-100 border-purple-200',
                titleClass: 'text-purple-700',
                questions: [
                    { q: "A customer's main priority for window tint is maximum heat rejection. Which film do you recommend?", o: ["Economy Dyed", "Premium Carbon", "Supreme Ceramic or CARPRO UVX", "The darkest film possible"], a: "Supreme Ceramic or CARPRO UVX" },
                    { q: "What is the most powerful tool for upselling from Carbon to Ceramic tint?", o: ["A brochure", "A video", "The heat lamp display", "A discount"], a: "The heat lamp display" },
                    { q: "What is the legal VLT% for the front windows on a sedan in Connecticut?", o: ["5%", "20%", "35%", "50%"], a: "35%" },
                    { q: "The 'TDS Difference' for tint installation emphasizes what key technique?", o: ["Hand-cutting all patterns", "Using a plotter for blade-free, precise cuts", "Using darker film than legal", "A 1-year warranty"], a: "Using a plotter for blade-free, precise cuts" },
                    { q: "A customer has an SUV and wants the rear windows very dark for privacy, but is worried about the front windows being too dark. What do you explain to them?", o: ["They have to have the same shade all around", "That in CT, SUVs can have any VLT on the rear windows, but the fronts must be 35% or lighter", "We can only tint the rear windows", "Tint is illegal on front windows"], a: "That in CT, SUVs can have any VLT on the rear windows, but the fronts must be 35% or lighter" },
                    { q: "What is TSER?", o: ["A brand of tint film", "The darkness of the film", "Total Solar Energy Rejected - the true measure of a film's heat-blocking performance", "A type of warranty"], a: "Total Solar Energy Rejected - the true measure of a film's heat-blocking performance" },
                    { q: "A client is worried about their cell phone signal being interrupted. Which film type completely eliminates this concern?", o: ["Dyed film", "Metallic film", "Carbon and Ceramic films", "All films interfere with signals"], a: "Carbon and Ceramic films" },
                    { q: "What is the best upsell to recommend to a customer who is already getting all their side and rear windows tinted?", o: ["A car wash", "An interior detail", "Adding the front windshield with a clear ceramic film for maximum heat rejection", "A discount on their next service"], a: "Adding the front windshield with a clear ceramic film for maximum heat rejection" },
                    { q: "What core problem does tint solve for a parent with young children in the back seat?", o: ["It makes the car look cooler", "It provides UV protection for their children's skin and reduces heat and glare for a more comfortable ride", "It helps the car go faster", "It makes the windows stronger"], a: "It provides UV protection for their children's skin and reduces heat and glare for a more comfortable ride" },
                    { q: "How long is the warranty we offer on our premium tint installations?", o: ["1 year", "5 years", "10 years", "Lifetime"], a: "10 years" }
                ]
            },
            {
                id: 'PPF',
                url: 'sales/sales_ppf.html',
                title: 'Selling PPF',
                subtitle: 'Rock chip protection, screen-protector analogy, Track Pack, wrapped edges, and self-healing.',
                cardClass: 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200',
                titleClass: 'text-indigo-700',
                questions: [
                    { q: "What is the primary, #1 selling point of Paint Protection Film?", o: ["UV Protection", "Gloss Enhancement", "Impact Protection from rock chips", "Hydrophobic properties"], a: "Impact Protection from rock chips" },
                    { q: "What is the most logical and beneficial service to upsell to a customer who has just purchased a full PPF front end?", o: ["An interior detail", "A ceramic coating over the entire vehicle", "A basic maintenance wash", "Windshield tint"], a: "A ceramic coating over the entire vehicle" },
                    { q: "The 'New Car Owner' is primarily motivated by what when considering PPF?", o: ["Saving money", "Anxiety about the first rock chip", "Making the car faster", "Changing the car's color"], a: "Anxiety about the first rock chip" },
                    { q: "What is the key difference between Standard and Premium PPF?", o: ["Color", "Thickness", "Warranty length and instant vs. heat-activated self-healing", "Price only"], a: "Warranty length and instant vs. heat-activated self-healing" },
                    { q: "What is the most powerful and relatable analogy for explaining PPF?", o: ["A permanent wax", "An extra layer of clear coat", "A screen protector for your car's paint", "A new paint job"], a: "A screen protector for your car's paint" },
                    { q: "A customer asks what happens if their PPF-covered bumper gets into a minor accident. What is the correct response?", o: ["The whole car needs to be re-filmed", "The film is designed to be a sacrificial layer; we can remove and replace the film on just the damaged panel, and the paint underneath will likely be preserved", "The warranty covers accidents", "The film cannot be removed"], a: "The film is designed to be a sacrificial layer; we can remove and replace the film on just the damaged panel, and the paint underneath will likely be preserved" },
                    { q: "The 'Track Pack' coverage option is designed for which type of customer?", o: ["The daily commuter", "The family with an SUV", "The enthusiast who drives their car hard and wants extra protection on high-wear areas", "The person selling their car"], a: "The enthusiast who drives their car hard and wants extra protection on high-wear areas" },
                    { q: "Why is it important to explain that we wrap the film around panel edges?", o: ["It uses more material", "It demonstrates a commitment to a seamless, virtually invisible installation", "It's required by law", "It makes the film easier to remove"], a: "It demonstrates a commitment to a seamless, virtually invisible installation" },
                    { q: "A customer with a brand new car is the ideal PPF client. Why?", o: ["Their car is already clean", "They are in the 'honeymoon phase' and are highly motivated to protect their investment BEFORE it gets damaged", "They have more money", "Their paint is softer"], a: "They are in the 'honeymoon phase' and are highly motivated to protect their investment BEFORE it gets damaged" },
                    { q: "What does the 'self-healing' property of PPF mean?", o: ["It cannot be damaged", "Light scratches and swirls will disappear from the film's top coat when heat is applied", "It repairs rock chips in the paint", "The film grows back if it is torn"], a: "Light scratches and swirls will disappear from the film's top coat when heat is applied" }
                ]
            },
            {
                id: 'Coatings',
                url: 'sales/sales_coatings.html',
                title: 'Selling Ceramic Coatings',
                subtitle: 'Hydrophobicity, UV protection, CQUARTZ vs. DQUARTZ tiers, and Total Surface Protection.',
                cardClass: 'bg-sky-50 hover:bg-sky-100 border-sky-200',
                titleClass: 'text-sky-700',
                questions: [
                    { q: "What is the essential service that must be performed before any ceramic coating application?", o: ["A basic car wash", "A clay bar treatment", "A minimum of a Level 1 Paint Enhancement", "Applying a wax"], a: "A minimum of a Level 1 Paint Enhancement" },
                    { q: "The 'lock it in' upsell refers to selling what service after a paint correction?", o: ["Window Tint", "Paint Protection Film", "A Ceramic Coating", "An interior detail"], a: "A Ceramic Coating" },
                    { q: "The 'Busy Professional' customer is primarily motivated by what benefit of ceramic coatings?", o: ["Extreme gloss", "Time-saving and convenience", "Scratch resistance", "Increased resale value"], a: "Time-saving and convenience" },
                    { q: "The 'Permanent Wax' analogy is used to explain which service?", o: ["PPF", "Window Tint", "Ceramic Coatings", "Detailing"], a: "Ceramic Coatings" },
                    { q: "What does 'hydrophobic' mean in the context of a ceramic coating?", o: ["It repels UV rays", "It repels scratches", "It repels water, making the car easy to clean", "It repels heat"], a: "It repels water, making the car easy to clean" },
                    { q: "What is the primary difference between CQUARTZ Lite and CQUARTZ Professional?", o: ["Color", "Durability and hardness", "Smell", "Application method"], a: "Durability and hardness" },
                    { q: "Why is selling a 'Total Surface Protection' package (wheels, glass, interior) a huge value for the client?", o: ["It's cheaper than doing them separately", "It provides comprehensive, long-term protection for every part of their vehicle", "It's the only way we sell coatings", "It makes the car sell for more"], a: "It provides comprehensive, long-term protection for every part of their vehicle" },
                    { q: "How does a ceramic coating protect against UV damage?", o: ["It makes the paint darker", "It acts as a sacrificial barrier, absorbing the UV rays before they can fade the clear coat", "It reflects all sunlight", "It doesn't protect against UV damage"], a: "It acts as a sacrificial barrier, absorbing the UV rays before they can fade the clear coat" },
                    { q: "A customer wants the ultimate in scratch resistance from a coating. Which product do you recommend?", o: ["CQUARTZ Lite", "CQUARTZ SiC", "CQUARTZ Professional", "DQUARTZ Professional"], a: "DQUARTZ Professional" },
                    { q: "A customer is worried about water spots. Which coating is known for its enhanced resistance to water spotting?", o: ["CQUARTZ Lite", "CQUARTZ SiC", "DQUARTZ Professional", "All coatings are the same"], a: "CQUARTZ SiC" }
                ]
            },
            {
                id: 'Paint Correction',
                url: 'sales/sales_paint_correction.html',
                title: 'Selling Paint Correction',
                subtitle: 'Inspection lights, Level 1/2/3 expectations, PDG credibility, and permanent defect removal.',
                cardClass: 'bg-blue-50 hover:bg-blue-100 border-blue-200',
                titleClass: 'text-blue-700',
                questions: [
                    { q: "What is the most important tool for a salesperson to use to show a customer the need for paint correction?", o: ["A flashlight", "A high-powered inspection light", "Their phone light", "Sunlight"], a: "A high-powered inspection light" },
                    { q: "Paint correction permanently removes defects. What does a traditional wax do?", o: ["Permanently removes defects", "Temporarily fills and hides minor swirls", "Makes the paint rough", "Changes the paint color"], a: "Temporarily fills and hides minor swirls" },
                    { q: "A 'Level 2 - One-Step Correction' is designed to remove what percentage of defects?", o: ["10-20%", "30-40%", "~70%", "95-99%"], a: "~70%" },
                    { q: "The 'Refinishing Fine Furniture' analogy is used to explain which service?", o: ["PPF", "Paint Correction", "Ceramic Coatings", "Detailing"], a: "Paint Correction" },
                    { q: "A customer with a new black car wants a coating but doesn't think they need paint correction. Why is this a critical educational moment?", o: ["You can't apply a coating to a new car", "Because you must explain that the coating will 'lock in' the existing dealership-installed swirls if they are not polished away first", "You should just apply the coating anyway", "New cars don't need coatings"], a: "Because you must explain that the coating will 'lock in' the existing dealership-installed swirls if they are not polished away first" },
                    { q: "What is the primary difference between a Level 1 Paint Enhancement and a Level 2 One-Step Correction?", o: ["Level 1 is a two-step process, Level 2 is one", "Level 1 is primarily for gloss enhancement with minimal correction, while Level 2 is designed to remove a significant amount of swirls", "They use the same products", "There is no difference"], a: "Level 1 is primarily for gloss enhancement with minimal correction, while Level 2 is designed to remove a significant amount of swirls" },
                    { q: "Why is using a Paint Depth Gauge (PDG) during a consultation a powerful sales tool?", o: ["It's fast", "It shows a high level of professionalism and care, demonstrating that you prioritize the safety of the vehicle's paint", "It tells you the color code", "It's required by the customer's insurance"], a: "It shows a high level of professionalism and care, demonstrating that you prioritize the safety of the vehicle's paint" },
                    { q: "A client wants their 10-year-old daily driver to look 'perfect'. What is the most important part of this consultation?", o: ["Selling them the most expensive package", "Managing their expectations about what is realistically achievable", "Telling them it's impossible", "Quoting them for a full repaint"], a: "Managing their expectations about what is realistically achievable" },
                    { q: "What is the main goal of a 'Two-Step Correction'?", o: ["To apply two layers of wax", "To use a heavy compounding step to remove deep defects, followed by a separate polishing step to refine the finish and restore gloss", "To wash the car twice", "To correct half the car at a time"], a: "To use a heavy compounding step to remove deep defects, followed by a separate polishing step to refine the finish and restore gloss" },
                    { q: "The 'Enthusiast' customer is the ideal profile for which level of paint correction?", o: ["Level 1 - Paint Enhancement", "A simple wax", "Level 3 - Two-Step Correction", "No correction is needed"], a: "Level 3 - Two-Step Correction" }
                ]
            },
            {
                id: 'Detailing',
                url: 'sales/sales_detailing.html',
                title: 'Selling Detailing',
                subtitle: 'Maintenance vs. Decon Wash, Basic vs. Full Interior Restoration, resale ROI, and expectations.',
                cardClass: 'bg-green-50 hover:bg-green-100 border-green-200',
                titleClass: 'text-green-700',
                questions: [
                    { q: "A customer with a coating should be sold which type of exterior service for regular cleaning?", o: ["Decontamination Wash", "Paint Enhancement", "Maintenance Wash", "A wax package"], a: "Maintenance Wash" },
                    { q: "A Decontamination Wash is recommended how often to maintain a coating/PPF warranty?", o: ["Every month", "Every 6 months", "Once a year", "Only when the car is new"], a: "Every 6 months" },
                    { q: "The primary upsell path for a new client asking for a 'good wash' is to what package?", o: ["A Maintenance Wash", "A Full Interior Restoration", "A Decontamination Wash, then a Paint Enhancement", "A basic wax"], a: "A Decontamination Wash, then a Paint Enhancement" },
                    { q: "A 'Full Interior Restoration' is designed to solve what core customer problem?", o: ["Remove some light dust", "Restore the 'new car feeling' of a sanitized, fresh, and comfortable space", "Prepare the car for a race", "Meet dealership trade-in requirements"], a: "Restore the 'new car feeling' of a sanitized, fresh, and comfortable space" },
                    { q: "What is the correct way to handle a request for severe smoke odor removal?", o: ["Suggest a basic interior detail", "Explain that it requires a full deep cleaning and a separate ozone treatment", "Spray air freshener", "Tell them it's not possible"], a: "Explain that it requires a full deep cleaning and a separate ozone treatment" },
                    { q: "A 'Maintenance Client' is primarily motivated by what?", o: ["Getting the lowest price", "Trying a new service every time", "Preserving their prior investment (like a coating) with consistent, professional care", "A one-time cleaning"], a: "Preserving their prior investment (like a coating) with consistent, professional care" },
                    { q: "What is the key selling point of a professional detail for someone about to sell their car?", o: ["It's a required step", "It's a good way to find any issues with the car", "It provides a huge return on investment by increasing the curb appeal and perceived value to potential buyers", "It makes the car smell nice"], a: "It provides a huge return on investment by increasing the curb appeal and perceived value to potential buyers" },
                    { q: "When managing expectations for stain removal, what is the most important thing to communicate to the customer?", o: ["That all stains can be removed", "That we will do everything possible, but some old or dye-based stains may be permanent", "That stain removal is free", "That we use a secret formula"], a: "That we will do everything possible, but some old or dye-based stains may be permanent" },
                    { q: "What is the difference between a 'Basic Interior Detail' and a 'Full Interior Restoration'?", o: ["There is no difference", "The Basic is a maintenance service for already clean cars; the Full Restoration is a deep cleaning for heavily soiled cars", "The Basic uses soap, the Full uses steam", "The Basic is for trucks, the Full is for cars"], a: "The Basic is a maintenance service for already clean cars; the Full Restoration is a deep cleaning for heavily soiled cars" },
                    { q: "The 'Discerning Owner' who notices their paint feels rough is the ideal customer for which service?", o: ["A basic wax", "A Maintenance Wash", "A Decontamination Wash", "An interior detail"], a: "A Decontamination Wash" }
                ]
            }
        ]
    }
};
