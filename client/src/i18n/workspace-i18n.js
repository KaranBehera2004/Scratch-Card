import { createContext, useContext } from "react";

// Only interface copy belongs here. Business names, branches, campaigns, offers,
// coupon identifiers and saved card languages must never be rewritten by UI locale.
const copy = {
  "Brand settings": ["ब्रांड सेटिंग्स", "బ్రాండ్ సెట్టింగ్‌లు"],
  "Brand controls": ["ब्रांड नियंत्रण", "బ్రాండ్ నియంత్రణలు"],
  "Staff by brand": ["ब्रांड के अनुसार स्टाफ", "బ్రాండ్ వారీగా సిబ్బంది"],
  "Brand name": ["ब्रांड का नाम", "బ్రాండ్ పేరు"],
  "Department name": ["विभाग का नाम", "విభాగం పేరు"],
  "Brand image": ["ब्रांड की छवि", "బ్రాండ్ చిత్రం"],
  "Retry image": ["छवि फिर से लोड करें", "చిత్రాన్ని మళ్లీ లోడ్ చేయండి"],
  "This brand image could not be loaded. Retry, or upload the logo again and save the brand.": ["ब्रांड की छवि लोड नहीं हुई। फिर कोशिश करें या लोगो दोबारा अपलोड करके ब्रांड सहेजें।", "బ్రాండ్ చిత్రం లోడ్ కాలేదు. మళ్లీ ప్రయత్నించండి లేదా లోగోను తిరిగి అప్‌లోడ్ చేసి బ్రాండ్‌ను సేవ్ చేయండి."],
  "Select brand": ["ब्रांड चुनें", "బ్రాండ్‌ను ఎంచుకోండి"],
  "Fixed brand": ["स्थायी ब्रांड", "స్థిర బ్రాండ్"],
  "Selectable brand": ["चुनने योग्य ब्रांड", "ఎంచుకోగల బ్రాండ్"],
  "Save brand": ["ब्रांड सहेजें", "బ్రాండ్‌ను సేవ్ చేయండి"],
  "Scratch-card branding": ["स्क्रैच-कार्ड ब्रांडिंग", "స్క్రాచ్ కార్డ్ బ్రాండింగ్"],
  "Automatic brand from department": ["विभाग से स्वचालित ब्रांड", "విభాగం నుండి స్వయంచాలక బ్రాండ్"],
  "Add brands & departments": ["ब्रांड और विभाग जोड़ें", "బ్రాండ్‌లు మరియు విభాగాలను జోడించండి"],
  "Remove image": ["छवि हटाएँ", "చిత్రాన్ని తీసివేయండి"],
  "Clear fixed brand": ["स्थायी ब्रांड साफ़ करें", "స్థిర బ్రాండ్‌ను తీసివేయండి"],
  "Search coupon code": ["कूपन कोड खोजें", "కూపన్ కోడ్ వెతకండి"],
  "Enter coupon code…": ["कूपन कोड दर्ज करें…", "కూపన్ కోడ్ నమోదు చేయండి…"],
  "Delete matching coupons": ["फ़िल्टर से मेल खाने वाले कूपन हटाएँ", "ఫిల్టర్‌కు సరిపోయే కూపన్లను తొలగించండి"],
  "Delete matching coupons ({count})": ["फ़िल्टर से मेल खाने वाले कूपन हटाएँ ({count})", "ఫిల్టర్‌కు సరిపోయే కూపన్లను తొలగించండి ({count})"],
  "Coupons to delete": ["हटाए जाने वाले कूपन", "తొలగించబోయే కూపన్లు"],
  "Delete all coupons ({count})": ["सभी कूपन हटाएँ ({count})", "అన్ని కూపన్లను తొలగించండి ({count})"],
  "Delete coupon ({count})": ["कूपन हटाएँ ({count})", "కూపన్ తొలగించండి ({count})"],
  "Delete permanently ({count})": ["स्थायी रूप से हटाएँ ({count})", "శాశ్వతంగా తొలగించండి ({count})"],
  "Deleted coupons": ["हटाए गए कूपन", "తొలగించిన కూపన్లు"],
  "Retained for super-admin recovery": ["सुपर एडमिन द्वारा पुनर्स्थापना के लिए सुरक्षित", "సూపర్ అడ్మిన్ పునరుద్ధరణ కోసం భద్రపరచబడినవి"],
  "Restore coupon": ["कूपन पुनर्स्थापित करें", "కూపన్ పునరుద్ధరించండి"],
  "Delete permanently": ["स्थायी रूप से हटाएँ", "శాశ్వతంగా తొలగించండి"],
  "Deleted by business": ["व्यवसाय द्वारा हटाए गए", "వ్యాపారం తొలగించినవి"],
  "Delete coupon": ["कूपन हटाएँ", "కూపన్ తొలగించండి"],
  "Coupon type": ["कूपन का प्रकार", "కూపన్ రకం"],
  "All coupons": ["सभी कूपन", "అన్ని కూపన్లు"],
  "Individual coupons": ["अलग-अलग बनाए गए कूपन", "విడిగా సృష్టించిన కూపన్లు"],
  "Bulk coupons": ["एक साथ बनाए गए कूपन", "బల్క్ కూపన్లు"],
  "Redemption method": ["रिडेम्प्शन का तरीका", "రిడెంప్షన్ విధానం"],
  "QR scanner": ["QR स्कैनर", "QR స్కానర్"],
  "Manual code": ["मैन्युअल कोड", "మాన్యువల్ కోడ్"],
  "Not recorded": ["दर्ज नहीं किया गया", "నమోదు కాలేదు"],
  "{remaining} of {limit} department slots remaining after saving this draft.": ["यह ड्राफ्ट सहेजने के बाद {limit} में से {remaining} विभाग स्लॉट बचेंगे।", "ఈ డ్రాఫ్ట్‌ను సేవ్ చేసిన తర్వాత {limit} విభాగాల స్లాట్లలో {remaining} మిగులుతాయి."],
  "{remaining} of {limit} branch slots remaining after saving this draft. This limit applies to all departments together.": ["यह ड्राफ्ट सहेजने के बाद {limit} में से {remaining} शाखा स्लॉट बचेंगे। यह सीमा सभी विभागों पर मिलाकर लागू होती है।", "ఈ డ్రాఫ్ట్‌ను సేవ్ చేసిన తర్వాత {limit} శాఖల స్లాట్లలో {remaining} మిగులుతాయి. ఈ పరిమితి అన్ని విభాగాలకు కలిపి వర్తిస్తుంది."],
  "{remaining} of {limit} branch slots remaining for this business. This limit applies to all departments together.": ["इस व्यवसाय के लिए {limit} में से {remaining} शाखा स्लॉट बचे हैं। यह सीमा सभी विभागों पर मिलाकर लागू होती है।", "ఈ వ్యాపారానికి {limit} శాఖల స్లాట్లలో {remaining} మిగిలి ఉన్నాయి. ఈ పరిమితి అన్ని విభాగాలకు కలిపి వర్తిస్తుంది."],
  "This draft needs {total} branch slots. Only {remaining} are available. Reduce the counts below before saving.": ["इस ड्राफ्ट के लिए {total} शाखा स्लॉट चाहिए। केवल {remaining} उपलब्ध हैं। सहेजने से पहले नीचे संख्या कम करें।", "ఈ డ్రాఫ్ట్‌కు {total} శాఖల స్లాట్లు అవసరం. {remaining} మాత్రమే అందుబాటులో ఉన్నాయి. సేవ్ చేసే ముందు కింద సంఖ్యలను తగ్గించండి."],
  "Filter by branch staff": ["शाखा कर्मचारियों के अनुसार फ़िल्टर", "శాఖ సిబ్బంది ఆధారంగా ఫిల్టర్ చేయండి"],
  "All branch staff": ["सभी शाखा कर्मचारी", "శాఖ సిబ్బంది అందరూ"],
  "Redeemed by": ["रिडीम करने वाला कर्मचारी", "రిడీమ్ చేసిన సిబ్బంది"],
  "Redeemed department": ["रिडीम किया गया विभाग", "రిడీమ్ చేసిన విభాగం"],
  "Redeemed branch": ["रिडीम की गई शाखा", "రిడీమ్ చేసిన శాఖ"],
  "Redeemed date & time": ["रिडीम की तारीख और समय", "రిడీమ్ చేసిన తేదీ మరియు సమయం"],
  "Departments & Branches": ["विभाग & शाखाएँ", "విభాగాలు & శాఖలు"],
  "Delete department?": ["विभाग हटाएँ?", "విభాగాన్ని తొలగించాలా?"],
  "Delete branch?": ["शाखा हटाएँ?", "శాఖను తొలగించాలా?"],
  "Delete department “{name}” and all branches under it? They will be removed from this workspace and archived for super administrators.": ["विभाग “{name}” और उसके अंतर्गत सभी शाखाएँ हटाएँ? इन्हें इस कार्यक्षेत्र से हटाकर सुपर एडमिन के लिए संग्रहित किया जाएगा।", "“{name}” విభాగాన్ని, దానిలోని అన్ని శాఖలను తొలగించాలా? ఇవి ఈ వర్క్‌స్పేస్ నుండి తీసివేయబడి సూపర్ అడ్మిన్‌ల కోసం భద్రపరచబడతాయి."],
  "Delete branch “{name}”? It will be removed from this workspace and archived for super administrators.": ["शाखा “{name}” हटाएँ? इसे इस कार्यक्षेत्र से हटाकर सुपर एडमिन के लिए संग्रहित किया जाएगा।", "“{name}” శాఖను తొలగించాలా? ఇది ఈ వర్క్‌స్పేస్ నుండి తీసివేయబడి సూపర్ అడ్మిన్‌ల కోసం భద్రపరచబడుతుంది."],
  "Delete staff account?": ["कर्मचारी खाता हटाएँ?", "సిబ్బంది ఖాతాను తొలగించాలా?"],
  "Deleting…": ["हटाया जा रहा है…", "తొలగిస్తోంది…"],
  "Staff account deleted.": ["कर्मचारी खाता हटा दिया गया।", "సిబ్బంది ఖాతా తొలగించబడింది."],
  "Delete staff": ["कर्मचारी हटाएँ", "సిబ్బందిని తొలగించండి"],
  "Delete staff account for {name}? They will lose login access immediately. Coupon redemption history will be kept.": ["{name} का कर्मचारी खाता हटाएँ? उनकी लॉगिन पहुँच तुरंत बंद हो जाएगी। कूपन उपयोग का इतिहास सुरक्षित रहेगा।", "{name} సిబ్బంది ఖాతాను తొలగించాలా? వారి లాగిన్ యాక్సెస్ వెంటనే నిలిపివేయబడుతుంది. కూపన్ రిడెంప్షన్ చరిత్ర అలాగే ఉంటుంది."],
  "Department and branch": ["विभाग और शाखा", "విభాగం మరియు శాఖ"],
  "Unable to restore this draft: {message}": ["यह ड्राफ्ट फिर से लोड नहीं हुआ: {message}", "ఈ డ్రాఫ్ట్‌ను తిరిగి లోడ్ చేయలేకపోయాం: {message}"],
  "{count} coupons saved successfully. {total} coupons saved in this draft.": ["{count} कूपन सफलतापूर्वक सहेजे गए। इस ड्राफ्ट में कुल {total} कूपन सहेजे गए हैं।", "{count} కూపన్లు విజయవంతంగా సేవ్ అయ్యాయి. ఈ డ్రాఫ్ట్‌లో మొత్తం {total} కూపన్లు సేవ్ అయ్యాయి."],
  "Existing batch recovered; no duplicate coupons created.": ["पहले से सहेजा गया बैच मिला; कोई कूपन दोबारा नहीं बना।", "ఇప్పటికే సేవ్ చేసిన బ్యాచ్ తిరిగి పొందబడింది; నకిలీ కూపన్లు సృష్టించబడలేదు."],
  "{count} coupons were saved, but recovery details could not be stored. Retry the saved request; no duplicate coupons will be created.": ["{count} कूपन सहेजे गए, लेकिन रिकवरी विवरण सहेजा नहीं गया। वही अनुरोध फिर भेजें; कूपन दोबारा नहीं बनेंगे।", "{count} కూపన్లు సేవ్ అయ్యాయి, కానీ రికవరీ వివరాలు సేవ్ కాలేదు. అదే అభ్యర్థనను మళ్లీ పంపండి; నకిలీ కూపన్లు సృష్టించబడవు."],
  "Unable to start a new draft. Your saved coupons are unchanged.": ["नया ड्राफ्ट शुरू नहीं हुआ। सहेजे गए कूपन नहीं बदले हैं।", "కొత్త డ్రాఫ్ట్ ప్రారంభించలేకపోయాం. సేవ్ చేసిన కూపన్లు మారలేదు."],
  "Quantity cannot be lower than coupons already generated for that branch.": ["संख्या उस शाखा के पहले से बने कूपनों से कम नहीं हो सकती।", "సంఖ్య ఆ శాఖకు ఇప్పటికే సృష్టించిన కూపన్ల కంటే తక్కువగా ఉండకూడదు."],
  "Could not load all saved coupons. Try again.": ["सभी सहेजे गए कूपन लोड नहीं हुए। दोबारा कोशिश करें।", "సేవ్ చేసిన అన్ని కూపన్లు లోడ్ కాలేదు. మళ్లీ ప్రయత్నించండి."],
  "All {count} coupons generated in this draft will be included, regardless of branch filters or pages.": ["इस ड्राफ्ट में बनाए गए सभी {count} कूपन शामिल होंगे, चाहे शाखा फ़िल्टर या पेज कोई भी हो।", "శాఖ ఫిల్టర్లు లేదా పేజీలతో సంబంధం లేకుండా ఈ డ్రాఫ్ట్‌లో సృష్టించిన మొత్తం {count} కూపన్లు చేర్చబడతాయి."],
  "Send via WhatsApp downloads all coupons from this draft as Excel and opens one chat in WhatsApp Web. Attach the downloaded file manually.": ["WhatsApp से भेजें इस ड्राफ्ट के सभी कूपनों की Excel फ़ाइल डाउनलोड करता है और WhatsApp Web में एक चैट खोलता है। डाउनलोड की गई फ़ाइल खुद जोड़ें।", "WhatsApp ద్వారా పంపండి ఈ డ్రాఫ్ట్‌లోని అన్ని కూపన్ల Excel ఫైల్‌ను డౌన్‌లోడ్ చేసి WhatsApp Webలో ఒక చాట్‌ను తెరుస్తుంది. డౌన్‌లోడ్ చేసిన ఫైల్‌ను మీరే జోడించండి."],
  "Keep this draft open: add another branch or increase a quantity to generate only the remaining coupons. Existing coupons are not generated again.": ["इस ड्राफ्ट में दूसरी शाखा जोड़ें या संख्या बढ़ाएँ। केवल बाकी कूपन बनेंगे; पुराने कूपन दोबारा नहीं बनेंगे।", "ఇదే డ్రాఫ్ట్‌లో మరో శాఖను జోడించండి లేదా సంఖ్యను పెంచండి. మిగిలిన కూపన్లు మాత్రమే సృష్టించబడతాయి; పాతవి మళ్లీ సృష్టించబడవు."],
  "Choose distinct branches. Maximum 1,000 new coupons per generation.": ["अलग-अलग शाखाएँ चुनें। हर बार अधिकतम 1,000 नए कूपन बनाए जा सकते हैं।", "వేర్వేరు శాఖలను ఎంచుకోండి. ప్రతిసారి గరిష్ఠంగా 1,000 కొత్త కూపన్లు సృష్టించవచ్చు."],
  "Quantity is the total wanted for this branch in this draft. Increasing it generates only the difference. Changing offer fields affects new coupons only.": ["संख्या इस ड्राफ्ट में शाखा के कुल कूपनों की है। बढ़ाने पर केवल अंतर के कूपन बनेंगे। ऑफ़र में बदलाव केवल नए कूपनों पर लागू होगा।", "సంఖ్య ఈ డ్రాఫ్ట్‌లో శాఖకు కావలసిన మొత్తం కూపన్లు. పెంచితే అదనపు కూపన్లు మాత్రమే సృష్టించబడతాయి. ఆఫర్ మార్పులు కొత్త కూపన్లకు మాత్రమే వర్తిస్తాయి."],
  "{saved} generated · {remaining} remaining": ["{saved} बने · {remaining} बाकी", "{saved} సృష్టించబడ్డాయి · {remaining} మిగిలాయి"],
  "Saved in this draft: {count} coupons": ["इस ड्राफ्ट में सहेजे गए: {count} कूपन", "ఈ డ్రాఫ్ట్‌లో సేవ్ చేసినవి: {count} కూపన్లు"],
  "Remaining to generate: {count} coupons": ["बनाने के लिए बाकी: {count} कूपन", "సృష్టించడానికి మిగిలినవి: {count} కూపన్లు"],
  "{count} coupons saved in this draft": ["इस ड्राफ्ट में {count} कूपन सहेजे गए", "ఈ డ్రాఫ్ట్‌లో {count} కూపన్లు సేవ్ అయ్యాయి"],
  "All requested coupons generated": ["सभी अनुरोधित कूपन बन गए", "కోరిన కూపన్లు అన్నీ సృష్టించబడ్డాయి"],
  "Start new draft": ["नया ड्राफ्ट शुरू करें", "కొత్త డ్రాఫ్ట్ ప్రారంభించండి"],
  "Download Excel includes every coupon generated in this draft, across all branches and generations, regardless of this filter or page.": ["Excel में इस ड्राफ्ट की सभी शाखाओं और सभी बार बनाए गए कूपन शामिल होंगे, चाहे फ़िल्टर या पेज कोई भी हो।", "Excel‌లో ఈ డ్రాఫ్ట్‌లోని అన్ని శాఖల నుంచి ప్రతిసారి సృష్టించిన కూపన్లు ఉంటాయి; ఫిల్టర్ లేదా పేజీతో సంబంధం లేదు."],
  "Single Card": ["एकल कार्ड", "ఒక కార్డ్"],
  "Bulk Generate": ["एक साथ बनाएँ", "బల్క్ సృష్టించండి"],
  "Branch-wise Quantity": ["शाखा के अनुसार संख्या", "శాఖల వారీగా సంఖ్య"],
  "Number of coupons": ["कूपनों की संख्या", "కూపన్ల సంఖ్య"],
  "Select branch": ["शाखा चुनें", "శాఖను ఎంచుకోండి"],
  "+ Add Branch": ["+ शाखा जोड़ें", "+ శాఖను జోడించండి"],
  "Create new branch": ["नई शाखा बनाएँ", "కొత్త శాఖను సృష్టించండి"],
  "Adds an existing branch to this batch. Each branch can appear only once.": ["इस बैच में मौजूदा शाखा जोड़ता है। हर शाखा केवल एक बार जोड़ी जा सकती है।", "ఈ బ్యాచ్‌కు ఇప్పటికే ఉన్న శాఖను జోడిస్తుంది. ప్రతి శాఖను ఒక్కసారి మాత్రమే జోడించవచ్చు."],
  "All active branches are already in this batch. Create or activate another branch to add a row.": ["सभी सक्रिय शाखाएँ इस बैच में पहले से हैं। नई पंक्ति जोड़ने के लिए दूसरी शाखा बनाएँ या सक्रिय करें।", "అన్ని క్రియాశీల శాఖలు ఇప్పటికే ఈ బ్యాచ్‌లో ఉన్నాయి. మరో వరుసను జోడించడానికి ఇంకొక శాఖను సృష్టించండి లేదా క్రియాశీలం చేయండి."],
  "Branch limit reached ({limit}). Contact your administrator to increase it.": ["शाखाओं की सीमा पूरी हो गई ({limit})। सीमा बढ़ाने के लिए अपने व्यवस्थापक से संपर्क करें।", "శాఖల పరిమితి చేరుకుంది ({limit}). పరిమితిని పెంచడానికి మీ నిర్వాహకుడిని సంప్రదించండి."],
  "Manage branches": ["शाखाएँ प्रबंधित करें", "శాఖలను నిర్వహించండి"],
  "Choose a branch in the empty row before adding another row.": ["दूसरी पंक्ति जोड़ने से पहले खाली पंक्ति में शाखा चुनें।", "మరో వరుసను జోడించే ముందు ఖాళీ వరుసలో ఒక శాఖను ఎంచుకోండి."],
  "Remove": ["हटाएँ", "తొలగించండి"],
  "Total: {count} coupons": ["कुल: {count} कूपन", "మొత్తం: {count} కూపన్లు"],
  "{name}: {count} coupons": ["{name}: {count} कूपन", "{name}: {count} కూపన్లు"],
  "Generate {count} Coupons": ["{count} कूपन बनाएँ", "{count} కూపన్లను సృష్టించండి"],
  "Retry saved batch": ["सहेजे बैच को फिर से प्राप्त करें", "సేవ్ చేసిన బ్యాచ్‌ను మళ్లీ పొందండి"],
  "Generated coupons": ["बनाए गए कूपन", "సృష్టించిన కూపన్లు"],
  "Download Excel": ["Excel डाउनलोड करें", "Excel డౌన్‌లోడ్ చేయండి"],
  "Preparing Excel…": ["Excel तैयार हो रहा है…", "Excel సిద్ధం చేస్తున్నాం…"],
  "Generate another batch": ["एक और बैच बनाएँ", "మరో బ్యాచ్‌ను సృష్టించండి"],
  "Filter results by branch": ["शाखा के अनुसार परिणाम", "శాఖ ప్రకారం ఫలితాలు"],
  "Import WhatsApp numbers from Excel": ["Excel से WhatsApp नंबर आयात करें", "Excel నుంచి WhatsApp నంబర్లను దిగుమతి చేయండి"],
  "Download Excel format": ["Excel प्रारूप डाउनलोड करें", "Excel నమూనాను డౌన్‌లోడ్ చేయండి"],
  "Upload Excel numbers": ["नंबरों की Excel फ़ाइल अपलोड करें", "నంబర్ల Excel ఫైల్‌ను అప్‌లోడ్ చేయండి"],
  "Remove import": ["आयात हटाएँ", "దిగుమతిని తొలగించండి"],
  "Reading Excel…": ["Excel पढ़ा जा रहा है…", "Excel చదువుతున్నాం…"],
  "Excel format downloaded. Enter one WhatsApp number per row, then upload the completed file.": ["Excel प्रारूप डाउनलोड हो गया। हर पंक्ति में एक WhatsApp नंबर भरें, फिर पूरी फ़ाइल अपलोड करें।", "Excel నమూనా డౌన్‌లోడ్ అయింది. ప్రతి వరుసలో ఒక WhatsApp నంబర్ నమోదు చేసి, పూర్తిచేసిన ఫైల్‌ను అప్‌లోడ్ చేయండి."],
  "Unable to download Excel format: {message}": ["Excel प्रारूप डाउनलोड नहीं हो सका: {message}", "Excel నమూనాను డౌన్‌లోడ్ చేయలేకపోయాం: {message}"],
  "Saved Excel import": ["सहेजा गया Excel आयात", "సేవ్ చేసిన Excel దిగుమతి"],
  "Import needs correction. No numbers will be assigned until all errors are fixed.": ["आयात में सुधार करें। सभी त्रुटियाँ ठीक होने तक कोई नंबर नहीं जोड़ा जाएगा।", "దిగుమతిని సరిచేయాలి. అన్ని లోపాలను సరిచేసే వరకు ఏ నంబర్‌నూ కేటాయించము."],
  "{count} numbers ready for {total} coupons.": ["{total} कूपनों के लिए {count} नंबर तैयार हैं।", "{total} కూపన్ల కోసం {count} నంబర్లు సిద్ధంగా ఉన్నాయి."],
  "Excel row {row}: {message}": ["Excel पंक्ति {row}: {message}", "Excel వరుస {row}: {message}"],
  "{count} more errors. Fix the workbook and upload it again.": ["{count} और त्रुटियाँ हैं। Excel फ़ाइल ठीक करके फिर अपलोड करें।", "ఇంకా {count} లోపాలు ఉన్నాయి. Excel ఫైల్‌ను సరిచేసి మళ్లీ అప్‌లోడ్ చేయండి."],
  "Showing the first 5 of {count} numbers. Every imported number will receive its own coupon assignment.": ["{count} नंबरों में से पहले 5 दिखाए गए हैं। हर आयात किए गए नंबर को अलग कूपन मिलेगा।", "{count} నంబర్లలో మొదటి 5 చూపిస్తున్నాం. దిగుమతి చేసిన ప్రతి నంబర్‌కు ప్రత్యేక కూపన్ కేటాయించబడుతుంది."],
  "Numbers stay private and never appear on the scratch card. Normal WhatsApp requires you to tap Send for each message; importing a file does not send messages.": ["नंबर निजी रहते हैं और स्क्रैच कार्ड पर नहीं दिखते। सामान्य WhatsApp में हर संदेश के लिए भेजें दबाना ज़रूरी है; फ़ाइल आयात करने से संदेश नहीं भेजे जाते।", "నంబర్లు గోప్యంగా ఉంటాయి, స్క్రాచ్ కార్డ్‌పై కనిపించవు. సాధారణ WhatsAppలో ప్రతి సందేశానికి పంపండి నొక్కాలి; ఫైల్ దిగుమతి చేయడం వల్ల సందేశాలు పంపబడవు."],
  "Send via WhatsApp": ["WhatsApp से भेजें", "WhatsApp ద్వారా పంపండి"],
  "Send batch Excel via WhatsApp Web": ["बैच की Excel फ़ाइल WhatsApp Web से भेजें", "బ్యాచ్ Excel ఫైల్‌ను WhatsApp Web ద్వారా పంపండి"],
  "No coupons found in this batch.": ["इस बैच में कोई कूपन नहीं मिला।", "ఈ బ్యాచ్‌లో కూపన్లు కనబడలేదు."],
  "{count} coupons": ["{count} कूपन", "{count} కూపన్లు"],
  "Recipient WhatsApp number": ["प्राप्तकर्ता का WhatsApp नंबर", "గ్రహీత WhatsApp నంబర్"],
  "Download Excel & open WhatsApp Web": ["Excel डाउनलोड करें और WhatsApp Web खोलें", "Excel డౌన్‌లోడ్ చేసి WhatsApp Web తెరవండి"],
  "I have permission to share these coupons and contact details with this number": ["मुझे इस नंबर पर ये कूपन और संपर्क विवरण साझा करने की अनुमति है", "ఈ నంబర్‌తో ఈ కూపన్లు, సంప్రదింపు వివరాలు పంచుకోవడానికి నాకు అనుమతి ఉంది"],
  "All {count} coupons in this batch will be included, regardless of branch filters or pages.": ["इस बैच के सभी {count} कूपन शामिल होंगे, चाहे शाखा फ़िल्टर या पृष्ठ कुछ भी हो।", "శాఖ ఫిల్టర్లు లేదా పేజీలతో సంబంధం లేకుండా ఈ బ్యాచ్‌లోని మొత్తం {count} కూపన్లు చేర్చబడతాయి."],
  "Excel includes each coupon’s assigned WhatsApp number. The recipient number below does not change those assignments.": ["Excel में हर कूपन से जुड़ा WhatsApp नंबर शामिल है। नीचे दिया प्राप्तकर्ता नंबर उन नंबरों को नहीं बदलता।", "Excelలో ప్రతి కూపన్‌కు కేటాయించిన WhatsApp నంబర్ ఉంటుంది. దిగువ గ్రహీత నంబర్ ఆ కేటాయింపులను మార్చదు."],
  "After WhatsApp Web opens, attach the downloaded Excel file using its attachment button, then click Send. This website cannot attach or send the file automatically.": ["WhatsApp Web खुलने के बाद उसके अटैचमेंट बटन से डाउनलोड की गई Excel फ़ाइल जोड़ें, फिर भेजें पर क्लिक करें। यह वेबसाइट फ़ाइल अपने आप जोड़ या भेज नहीं सकती।", "WhatsApp Web తెరిచిన తర్వాత దాని అటాచ్‌మెంట్ బటన్‌తో డౌన్‌లోడ్ చేసిన Excel ఫైల్‌ను జోడించి, పంపండి క్లిక్ చేయండి. ఈ వెబ్‌సైట్ ఫైల్‌ను స్వయంచాలకంగా జోడించదు లేదా పంపదు."],
  "Excel downloaded. Attach the file in WhatsApp Web and click Send. Nothing has been sent automatically.": ["Excel डाउनलोड हो गई। फ़ाइल WhatsApp Web में जोड़ें और भेजें पर क्लिक करें। कुछ भी अपने आप नहीं भेजा गया है।", "Excel డౌన్‌లోడ్ అయింది. ఫైల్‌ను WhatsApp Webలో జోడించి పంపండి క్లిక్ చేయండి. ఏదీ స్వయంచాలకంగా పంపబడలేదు."],
  "Excel downloaded, but your browser blocked WhatsApp Web. Allow popups, then click Open WhatsApp Web.": ["Excel डाउनलोड हो गई, लेकिन ब्राउज़र ने WhatsApp Web खोलने से रोका। पॉपअप की अनुमति दें, फिर WhatsApp Web खोलें पर क्लिक करें।", "Excel డౌన్‌లోడ్ అయింది, కానీ మీ బ్రౌజర్ WhatsApp Webను అడ్డుకుంది. పాపప్‌లను అనుమతించి, WhatsApp Web తెరవండి క్లిక్ చేయండి."],
  "Could not prepare the batch Excel: {message}": ["बैच की Excel फ़ाइल तैयार नहीं हो सकी: {message}", "బ్యాచ్ Excel ఫైల్‌ను సిద్ధం చేయలేకపోయాం: {message}"],
  "WhatsApp Web could not be opened. Allow popups and try again.": ["WhatsApp Web नहीं खुल सका। पॉपअप की अनुमति देकर फिर कोशिश करें।", "WhatsApp Webను తెరవలేకపోయాం. పాపప్‌లను అనుమతించి మళ్లీ ప్రయత్నించండి."],
  "Send via WhatsApp downloads the entire batch as Excel and opens one chat. Attach the downloaded file manually in WhatsApp.": ["WhatsApp से भेजें पूरे बैच की Excel फ़ाइल डाउनलोड करता है और एक चैट खोलता है। डाउनलोड की गई फ़ाइल WhatsApp में खुद जोड़ें।", "WhatsApp ద్వారా పంపండి మొత్తం బ్యాచ్‌ను Excelగా డౌన్‌లోడ్ చేసి ఒక చాట్‌ను తెరుస్తుంది. డౌన్‌లోడ్ చేసిన ఫైల్‌ను WhatsAppలో మీరే జోడించండి."],
  "Send coupons via WhatsApp": ["WhatsApp से कूपन भेजें", "WhatsApp ద్వారా కూపన్లు పంపండి"],
  "Open WhatsApp Web": ["WhatsApp Web खोलें", "WhatsApp Web తెరవండి"],
  "I sent this message": ["मैंने यह संदेश भेज दिया", "నేను ఈ సందేశాన్ని పంపాను"],
  "Previous coupon": ["पिछला कूपन", "మునుపటి కూపన్"],
  "Next coupon": ["अगला कूपन", "తరువాతి కూపన్"],
  "I have permission to message these numbers": ["मुझे इन नंबरों पर संदेश भेजने की अनुमति है", "ఈ నంబర్లకు సందేశాలు పంపడానికి నాకు అనుమతి ఉంది"],
  "Manual sending only. Open each chat, tap Send in WhatsApp, then return here to confirm.": ["केवल मैन्युअल भेजना। हर चैट खोलें, WhatsApp में भेजें दबाएँ, फिर यहाँ आकर पुष्टि करें।", "మాన్యువల్‌గా మాత్రమే పంపాలి. ప్రతి చాట్ తెరిచి, WhatsAppలో పంపండి నొక్కి, ఇక్కడికి తిరిగి వచ్చి నిర్ధారించండి."],
  "No number assigned": ["कोई नंबर नहीं जोड़ा गया", "నంబర్ కేటాయించబడలేదు"],
  "This coupon has expired. Do not send this link; move to the next coupon.": ["इस कूपन की समय-सीमा समाप्त हो गई है। यह लिंक न भेजें; अगले कूपन पर जाएँ।", "ఈ కూపన్ గడువు ముగిసింది. ఈ లింక్‌ను పంపవద్దు; తదుపరి కూపన్‌కు వెళ్లండి."],
  "Restoring saved batch results…": ["सहेजे गए बैच के परिणाम वापस लाए जा रहे हैं…", "సేవ్ చేసిన బ్యాచ్ ఫలితాలను పునరుద్ధరిస్తున్నాం…"],
  "Saved batch results could not be loaded.": ["सहेजे गए बैच के परिणाम लोड नहीं हो सके।", "సేవ్ చేసిన బ్యాచ్ ఫలితాలను లోడ్ చేయలేకపోయాం."],
  "Retry loading batch": ["बैच फिर से लोड करें", "బ్యాచ్‌ను మళ్లీ లోడ్ చేయండి"],
  "Start new batch": ["नया बैच शुरू करें", "కొత్త బ్యాచ్ ప్రారంభించండి"],
  "This batch is complete. Start a new batch to change branches or quantities.": ["यह बैच पूरा हो गया है। शाखाएँ या कूपनों की संख्या बदलने के लिए नया बैच शुरू करें।", "ఈ బ్యాచ్ పూర్తయింది. శాఖలు లేదా కూపన్ల సంఖ్యను మార్చడానికి కొత్త బ్యాచ్‌ను ప్రారంభించండి."],
  "Unable to restore this batch: {message}": ["यह बैच वापस नहीं लाया जा सका: {message}", "ఈ బ్యాచ్‌ను పునరుద్ధరించలేకపోయాం: {message}"],
  "Loading current coupon assignments…": ["कूपनों के मौजूदा नंबर लोड किए जा रहे हैं…", "ప్రస్తుత కూపన్ నంబర్ కేటాయింపులను లోడ్ చేస్తున్నాం…"],
  "Could not load current assignments: {message}": ["मौजूदा नंबर लोड नहीं हो सके: {message}", "ప్రస్తుత నంబర్ కేటాయింపులను లోడ్ చేయలేకపోయాం: {message}"],
  "{count} coupons have private WhatsApp assignments. Send via WhatsApp opens one chat at a time; you must tap Send in WhatsApp for each message.": ["{count} कूपनों से निजी WhatsApp नंबर जुड़े हैं। WhatsApp से भेजें एक बार में एक चैट खोलता है; हर संदेश के लिए WhatsApp में भेजें दबाना ज़रूरी है।", "{count} కూపన్లకు గోప్యమైన WhatsApp నంబర్లు కేటాయించబడ్డాయి. WhatsApp ద్వారా పంపండి ఒకేసారి ఒక చాట్‌ను తెరుస్తుంది; ప్రతి సందేశానికి WhatsAppలో పంపండి నొక్కాలి."],
  "To send coupons, import WhatsApp numbers before generating the batch, or add an optional shared number.": ["कूपन भेजने के लिए, बैच बनाने से पहले WhatsApp नंबर आयात करें या वैकल्पिक साझा नंबर जोड़ें।", "కూపన్లు పంపడానికి, బ్యాచ్‌ను సృష్టించే ముందు WhatsApp నంబర్లను దిగుమతి చేయండి లేదా ఐచ్ఛికంగా ఒకే ఉమ్మడి నంబర్‌ను జోడించండి."],
  "All {count} assigned coupons are included, regardless of the results filter or page.": ["सभी {count} नंबर से जुड़े कूपन शामिल हैं, चाहे परिणाम का फ़िल्टर या पृष्ठ कुछ भी हो।", "ఫలితాల ఫిల్టర్ లేదా పేజీతో సంబంధం లేకుండా, నంబర్లు కేటాయించిన మొత్తం {count} కూపన్లు చేర్చబడ్డాయి."],
  "{count} coupons skipped: no valid number, expired, disabled or already redeemed.": ["{count} कूपन छोड़े गए: सही नंबर नहीं है, समय समाप्त है, निष्क्रिय हैं या पहले ही इस्तेमाल हो चुके हैं।", "{count} కూపన్లు దాటవేయబడ్డాయి: చెల్లుబాటు అయ్యే నంబర్ లేదు, గడువు ముగిసింది, నిలిపివేయబడ్డాయి లేదా ఇప్పటికే ఉపయోగించబడ్డాయి."],
  "{confirmed} of {total} messages confirmed by you. WhatsApp delivery is not verified.": ["आपने {total} में से {confirmed} संदेश भेजने की पुष्टि की है। WhatsApp पर संदेश पहुँचने की पुष्टि नहीं की गई है।", "మొత్తం {total} సందేశాల్లో {confirmed} పంపినట్లు మీరు నిర్ధారించారు. WhatsAppలో సందేశం చేరినట్లు ధృవీకరించలేదు."],
  "Coupon {current} of {total}": ["{total} में से कूपन {current}", "మొత్తం {total}లో కూపన్ {current}"],
  "You confirmed sending this message.": ["आपने यह संदेश भेजने की पुष्टि की है।", "ఈ సందేశాన్ని పంపినట్లు మీరు నిర్ధారించారు."],
  "Chat opened. Tap Send in WhatsApp before confirming here.": ["चैट खुल गई। यहाँ पुष्टि करने से पहले WhatsApp में भेजें दबाएँ।", "చాట్ తెరవబడింది. ఇక్కడ నిర్ధారించే ముందు WhatsAppలో పంపండి నొక్కండి."],
  "This chat has not been opened yet.": ["यह चैट अभी नहीं खोली गई है।", "ఈ చాట్‌ను ఇంకా తెరవలేదు."],
  "Reopen WhatsApp chat": ["WhatsApp चैट फिर खोलें", "WhatsApp చాట్‌ను మళ్లీ తెరవండి"],
  "Your browser blocked the WhatsApp chat. Allow popups for this site, then click Open WhatsApp chat again.": ["आपके ब्राउज़र ने WhatsApp चैट खोलने से रोका। इस साइट के पॉपअप की अनुमति दें, फिर WhatsApp चैट खोलें पर दोबारा क्लिक करें।", "మీ బ్రౌజర్ WhatsApp చాట్‌ను అడ్డుకుంది. ఈ సైట్‌కు పాపప్‌లను అనుమతించి, WhatsApp చాట్ తెరవండి బటన్‌ను మళ్లీ నొక్కండి."],
  "Imported number preview": ["आयात किए गए नंबरों का पूर्वावलोकन", "దిగుమతి చేసిన నంబర్ల ప్రివ్యూ"],
  "One number per coupon. Use the WhatsApp Number column. The optional Branch column must be filled for every number or left blank for all numbers. Blank branches are assigned in the order shown above.": ["हर कूपन के लिए एक नंबर दें। WhatsApp Number कॉलम का उपयोग करें। वैकल्पिक Branch कॉलम में हर नंबर की शाखा भरें या सभी के लिए खाली रखें। खाली शाखाएँ ऊपर दिखाई गई क्रम के अनुसार जोड़ी जाएँगी।", "ప్రతి కూపన్‌కు ఒక నంబర్ ఇవ్వండి. WhatsApp Number కాలమ్‌ను ఉపయోగించండి. ఐచ్ఛిక Branch కాలమ్‌లో ప్రతి నంబర్‌కు శాఖను నమోదు చేయండి లేదా అన్నింటికీ ఖాళీగా ఉంచండి. ఖాళీ శాఖలు పైన చూపిన క్రమంలో కేటాయించబడతాయి."],
  "Format phone cells as Text and include the country code, for example +91. Excel contact counts must match each branch's quantity. Maximum 1,000 numbers; .xlsx files up to 5 MB.": ["फ़ोन नंबर वाले सेल का प्रारूप Text रखें और देश कोड, जैसे +91, जोड़ें। Excel में नंबरों की संख्या हर शाखा की कूपन संख्या से मेल खानी चाहिए। अधिकतम 1,000 नंबर; .xlsx फ़ाइल 5 MB तक।", "ఫోన్ నంబర్ సెల్‌లను Text రూపంలో ఉంచి, దేశ కోడ్‌ను చేర్చండి, ఉదాహరణకు +91. Excelలోని నంబర్ల సంఖ్య ప్రతి శాఖ కూపన్ల సంఖ్యతో సరిపోవాలి. గరిష్ఠంగా 1,000 నంబర్లు; .xlsx ఫైల్ 5 MB వరకు."],
  "Previous": ["पिछला", "మునుపటి"],
  "Next": ["अगला", "తరువాత"],
  "Redemption branch": ["कूपन उपयोग की शाखा", "కూపన్ వినియోగ శాఖ"],
  "Coupon code": ["कूपन कोड", "కూపన్ కోడ్"],
  "Offer": ["ऑफर", "ఆఫర్"],
  "Scratch link": ["स्क्रैच लिंक", "స్క్రాచ్ లింక్"],
  "Expiry": ["समाप्ति", "గడువు"],
  "Overview": ["अवलोकन", "అవలోకనం"],
  "Create scratch card": ["स्क्रैच कार्ड बनाएँ", "స్క్రాచ్ కార్డ్ సృష్టించండి"],
  "Campaigns": ["अभियान", "ప్రచారాలు"],
  "Coupons": ["कूपन", "కూపన్లు"],
  "Branches": ["शाखाएँ", "శాఖలు"],
  "Branch staff": ["शाखा स्टाफ", "శాఖ సిబ్బంది"],
  "Business settings": ["व्यवसाय सेटिंग्स", "వ్యాపార సెట్టింగ్‌లు"],
  "Scratch cards": ["स्क्रैच कार्ड", "స్క్రాచ్ కార్డులు"],
  "Business": ["व्यवसाय", "వ్యాపారం"],
  "Business workspace": ["व्यवसाय कार्यक्षेत्र", "వ్యాపార కార్యస్థలం"],
  "Workspace": ["कार्यक्षेत्र", "కార్యస్థలం"],
  "Business account": ["व्यवसाय खाता", "వ్యాపార ఖాతా"],
  "Business owner": ["व्यवसाय मालिक", "వ్యాపార యజమాని"],
  "admin": ["व्यवस्थापक", "నిర్వాహకుడు"],
  "editor": ["संपादक", "ఎడిటర్"],
  "viewer": ["दर्शक", "వీక్షకుడు"],
  "WORKSPACE MANAGEMENT": ["कार्यक्षेत्र प्रबंधन", "కార్యస్థల నిర్వహణ"],
  "BUSINESS OVERVIEW": ["व्यवसाय अवलोकन", "వ్యాపార అవలోకనం"],
  "{name} workspace": ["{name} कार्यक्षेत्र", "{name} కార్యస్థలం"],
  "Manage rewards, monitor activity, and keep your team in sync.": ["इनाम प्रबंधित करें, गतिविधि देखें और अपनी टीम के साथ तालमेल रखें।", "బహుమతులను నిర్వహించండి, కార్యకలాపాలను గమనించండి, మీ బృందంతో సమన్వయం చేసుకోండి."],
  "{count} reward campaigns": ["{count} इनाम अभियान", "{count} బహుమతి ప్రచారాలు"],
  "Available rewards": ["उपलब्ध इनाम", "అందుబాటులో ఉన్న బహుమతులు"],
  "Ready to be scratched": ["स्क्रैच करने के लिए तैयार", "స్క్రాచ్ చేయడానికి సిద్ధం"],
  "Redeemed coupons": ["इस्तेमाल किए गए कूपन", "ఉపయోగించిన కూపన్లు"],
  "One-time rewards unlocked": ["एक बार के इनाम खोले गए", "ఒక్కసారి బహుమతులు తెరుచుకున్నాయి"],
  "Redemption rate": ["कूपन उपयोग दर", "కూపన్ వినియోగ రేటు"],
  "{used} of {total} scratch cards": ["{total} में से {used} स्क्रैच कार्ड", "{total} స్క్రాచ్ కార్డుల్లో {used}"],
  "Redemption activity": ["कूपन उपयोग गतिविधि", "కూపన్ వినియోగ కార్యకలాపాలు"],
  "Last 7 days": ["पिछले 7 दिन", "గత 7 రోజులు"],
  "{count} redemptions": ["{count} कूपन उपयोग", "{count} కూపన్ వినియోగాలు"],
  "WORKSPACE HEALTH": ["कार्यक्षेत्र स्थिति", "కార్యస్థల స్థితి"],
  "Keep your rewards running.": ["अपने इनाम सक्रिय रखें।", "మీ బహుమతులను కొనసాగించండి."],
  "{count} branches": ["{count} शाखाएँ", "{count} శాఖలు"],
  "Manage your business locations": ["अपने व्यवसाय की शाखाएँ प्रबंधित करें", "మీ వ్యాపార శాఖలను నిర్వహించండి"],
  "View": ["देखें", "చూడండి"],
  "{count} campaigns": ["{count} अभियान", "{count} ప్రచారాలు"],
  "Grouped scratch-card rewards": ["समूहबद्ध स्क्रैच-कार्ड इनाम", "సమూహాలుగా ఉన్న స్క్రాచ్ కార్డ్ బహుమతులు"],
  "Recent scratch cards": ["हाल के स्क्रैच कार्ड", "ఇటీవలి స్క్రాచ్ కార్డులు"],
  "Your latest offers and reward activity.": ["आपके नए ऑफर और इनाम गतिविधि।", "మీ తాజా ఆఫర్లు మరియు బహుమతి కార్యకలాపాలు."],
  "View all": ["सभी देखें", "అన్నీ చూడండి"],
  "Reward & coupon": ["इनाम और कूपन", "బహుమతి మరియు కూపన్"],
  "Branch": ["शाखा", "శాఖ"],
  "Phone number": ["फ़ोन नंबर", "ఫోన్ నంబర్"],
  "WhatsApp number": ["WhatsApp नंबर", "WhatsApp నంబర్"],
  "Coupon filters": ["कूपन फ़िल्टर", "కూపన్ ఫిల్టర్లు"],
  "Clear filters": ["फ़िल्टर हटाएँ", "ఫిల్టర్లు తొలగించండి"],
  "Search WhatsApp number": ["WhatsApp नंबर खोजें", "WhatsApp నంబర్ వెతకండి"],
  "Number or last digits…": ["नंबर या अंतिम अंक…", "నంబర్ లేదా చివరి అంకెలు…"],
  "Filter by branch": ["शाखा के अनुसार फ़िल्टर", "శాఖ ఆధారంగా ఫిల్టర్ చేయండి"],
  "Filter by department": ["विभाग के अनुसार फ़िल्टर", "విభాగం ఆధారంగా ఫిల్టర్ చేయండి"],
  "Any branch": ["कोई भी शाखा", "ఏ శాఖ అయినా"],
  "No specific branch": ["कोई विशेष शाखा नहीं", "నిర్దిష్ట శాఖ లేదు"],
  "Filter by campaign": ["अभियान के अनुसार फ़िल्टर", "ప్రచారం ఆధారంగా ఫిల్టర్ చేయండి"],
  "All campaigns": ["सभी अभियान", "అన్ని ప్రచారాలు"],
  "Created date range": ["बनाने की तारीख की अवधि", "సృష్టించిన తేదీల పరిధి"],
  "All time": ["सभी तारीखें", "అన్ని తేదీలు"],
  "Today": ["आज", "ఈ రోజు"],
  "Last 30 days": ["पिछले 30 दिन", "గత 30 రోజులు"],
  "Custom dates": ["चुनी गई तारीखें", "అనుకూల తేదీలు"],
  "Created from": ["बनाने की तारीख से", "సృష్టించిన తేదీ నుండి"],
  "Created to": ["बनाने की तारीख तक", "సృష్టించిన తేదీ వరకు"],
  "Date filters use the card creation date.": ["तारीख फ़िल्टर कार्ड बनाने की तारीख पर लागू होते हैं।", "తేదీ ఫిల్టర్లు కార్డ్ సృష్టించిన తేదీపై వర్తిస్తాయి."],
  "Showing {count} of {total} coupons": ["{total} में से {count} कूपन दिखाए जा रहे हैं", "{total} కూపన్లలో {count} చూపబడుతున్నాయి"],
  "Choose valid dates for the custom range.": ["चुनी गई अवधि के लिए सही तारीखें चुनें।", "అనుకూల పరిధి కోసం సరైన తేదీలు ఎంచుకోండి."],
  "From date must be on or before To date.": ["शुरुआती तारीख अंतिम तारीख से पहले या उसी दिन होनी चाहिए।", "ప్రారంభ తేదీ ముగింపు తేదీకి ముందు లేదా అదే రోజున ఉండాలి."],
  "Direct send": ["सीधे भेजें", "నేరుగా పంపండి"],
  "Export campaigns": ["अभियान निर्यात करें", "ప్రచారాలను ఎగుమతి చేయండి"],
  "Export branches": ["शाखाएँ निर्यात करें", "శాఖలను ఎగుమతి చేయండి"],
  "Expiry date": ["समाप्ति तिथि", "గడువు తేదీ"],
  "No expiry": ["कोई समाप्ति तिथि नहीं", "గడువు లేదు"],
  "Enter the customer's WhatsApp number.": ["ग्राहक का WhatsApp नंबर दर्ज करें।", "కస్టమర్ WhatsApp నంబర్ నమోదు చేయండి."],
  "Enter a valid WhatsApp number with country code, or a 10-digit Indian mobile number.": ["देश कोड के साथ सही WhatsApp नंबर या 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।", "దేశ కోడ్‌తో చెల్లుబాటు అయ్యే WhatsApp నంబర్ లేదా 10 అంకెల భారతీయ మొబైల్ నంబర్ నమోదు చేయండి."],
  "Enter a 10-digit Indian mobile number or include the country code (e.g. +91). Never shown on the shared card.": ["10 अंकों का भारतीय मोबाइल नंबर दर्ज करें या देश कोड (जैसे +91) जोड़ें। साझा किए गए कार्ड पर नहीं दिखेगा।", "10 అంకెల భారతీయ మొబైల్ నంబర్ నమోదు చేయండి లేదా దేశ కోడ్ (ఉదా. +91) చేర్చండి. షేర్ చేసిన కార్డ్‌పై కనిపించదు."],
  "Direct send creates the card and opens the customer's WhatsApp chat. Review the message and tap Send in WhatsApp.": ["सीधे भेजें कार्ड बनाकर ग्राहक की WhatsApp चैट खोलता है। संदेश जाँचें और WhatsApp में भेजें दबाएँ।", "నేరుగా పంపండి కార్డ్‌ను సృష్టించి కస్టమర్ WhatsApp చాట్‌ను తెరుస్తుంది. సందేశాన్ని చూసి WhatsAppలో పంపండి నొక్కండి."],
  "WhatsApp could not open. Use Share on WhatsApp below to open the customer's chat.": ["WhatsApp नहीं खुला। ग्राहक की चैट खोलने के लिए नीचे WhatsApp पर साझा करें दबाएँ।", "WhatsApp తెరవలేకపోయింది. కస్టమర్ చాట్ తెరవడానికి దిగువన WhatsAppలో షేర్ చేయండి నొక్కండి."],
  "Customer phone number (optional)": ["ग्राहक का फ़ोन नंबर (वैकल्पिक)", "కస్టమర్ ఫోన్ నంబర్ (ఐచ్ఛికం)"],
  "Visible only in Coupons, never on the shared card.": ["केवल कूपन सूची में दिखेगा, साझा किए गए कार्ड पर नहीं।", "కూపన్ల జాబితాలో మాత్రమే కనిపిస్తుంది, షేర్ చేసిన కార్డ్‌పై కనిపించదు."],
  "Enter a valid phone number with 7 to 15 digits.": ["7 से 15 अंकों वाला सही फ़ोन नंबर दर्ज करें।", "7 నుండి 15 అంకెలతో చెల్లుబాటు అయ్యే ఫోన్ నంబర్ నమోదు చేయండి."],
  "Total scratch cards": ["कुल स्क्रैच कार्ड", "మొత్తం స్క్రాచ్ కార్డులు"],
  "Across all campaigns and branches": ["सभी अभियानों और शाखाओं में", "అన్ని ప్రచారాలు మరియు శాఖల్లో"],
  "Campaign results are grouped by business and branch. All branches counts cards without a specific branch.": ["अभियान के परिणाम व्यवसाय और शाखा के अनुसार दिखाए जाते हैं। सभी शाखाएँ में वे कार्ड गिने जाते हैं जिनकी कोई विशेष शाखा नहीं है।", "ప్రచార ఫలితాలు వ్యాపారం మరియు శాఖల వారీగా చూపబడతాయి. అన్ని శాఖలు కింద నిర్దిష్ట శాఖ లేని కార్డులు లెక్కించబడతాయి."],
  "Campaign": ["अभियान", "ప్రచారం"],
  "Status": ["स्थिति", "స్థితి"],
  "Created": ["बनाने की तारीख", "సృష్టించిన తేదీ"],
  "Actions": ["कार्रवाई", "చర్యలు"],
  "All branches": ["सभी शाखाएँ", "అన్ని శాఖలు"],
  "All departments": ["सभी विभाग", "అన్ని విభాగాలు"],
  "General rewards": ["सामान्य इनाम", "సాధారణ బహుమతులు"],
  "Preview": ["पूर्वावलोकन", "ప్రివ్యూ"],
  "Copy link": ["लिंक कॉपी करें", "లింక్ కాపీ చేయండి"],
  "Enable": ["सक्रिय करें", "ప్రారంభించండి"],
  "Disable": ["निष्क्रिय करें", "నిలిపివేయండి"],
  "active": ["सक्रिय", "క్రియాశీలం"],
  "paused": ["रुका हुआ", "నిలిపివేయబడింది"],
  "available": ["उपलब्ध", "అందుబాటులో ఉంది"],
  "opened": ["खोला गया", "తెరవబడింది"],
  "redeemed": ["इस्तेमाल किया गया", "ఉపయోగించబడింది"],
  "scratched": ["स्क्रैच किया गया", "స్క్రాచ్ చేయబడింది"],
  "disabled": ["निष्क्रिय", "నిలిపివేయబడింది"],
  "expired": ["समाप्त", "గడువు ముగిసింది"],
  "All statuses": ["सभी स्थितियाँ", "అన్ని స్థితులు"],
  "Coupon status": ["कूपन की स्थिति", "కూపన్ స్థితి"],
  "Search {section}…": ["{section} खोजें…", "{section} వెతకండి…"],
  "Search {section}": ["{section} खोजें", "{section} వెతకండి"],
  "Refresh data": ["डेटा रीफ़्रेश करें", "డేటాను రిఫ్రెష్ చేయండి"],
  "Working…": ["काम जारी है…", "పని జరుగుతోంది…"],
  "Loading workspace…": ["कार्यक्षेत्र लोड हो रहा है…", "కార్యస్థలం లోడ్ అవుతోంది…"],
  "Restoring your workspace…": ["आपका कार्यक्षेत्र वापस लाया जा रहा है…", "మీ కార్యస్థలాన్ని పునరుద్ధరిస్తోంది…"],
  "Retry": ["फिर कोशिश करें", "మళ్లీ ప్రయత్నించండి"],
  "Sign out": ["साइन आउट", "సైన్ అవుట్"],
  "Language": ["भाषा", "భాష"],
  "Dark mode": ["डार्क मोड", "డార్క్ మోడ్"],
  "Switch to light mode": ["लाइट मोड में बदलें", "లైట్ మోడ్‌కు మార్చండి"],
  "Switch to dark mode": ["डार्क मोड में बदलें", "డార్క్ మోడ్‌కు మార్చండి"],
  "Open navigation": ["मेन्यू खोलें", "మెనూను తెరవండి"],
  "Close menu": ["मेन्यू बंद करें", "మెనూను మూసివేయండి"],
  "Dismiss notification": ["सूचना हटाएँ", "నోటిఫికేషన్‌ను మూసివేయండి"],
  "Changes saved successfully.": ["बदलाव सफलतापूर्वक सहेजे गए।", "మార్పులు విజయవంతంగా సేవ్ అయ్యాయి."],
  "Excel download started.": ["Excel डाउनलोड शुरू हो गया।", "Excel డౌన్‌లోడ్ ప్రారంభమైంది."],
  "Share link copied.": ["साझा करने वाला लिंक कॉपी हो गया।", "షేర్ లింక్ కాపీ అయింది."],
  "Unable to copy. Open the card to copy its URL.": ["कॉपी नहीं हुआ। लिंक कॉपी करने के लिए कार्ड खोलें।", "కాపీ చేయలేకపోయాం. లింక్‌ను కాపీ చేయడానికి కార్డ్ తెరవండి."],
  "No records found": ["कोई रिकॉर्ड नहीं मिला", "రికార్డులు కనబడలేదు"],
  "Create a record or adjust your search.": ["रिकॉर्ड बनाएँ या अपनी खोज बदलें।", "రికార్డ్ సృష్టించండి లేదా మీ శోధనను మార్చండి."],
  "Address": ["पता", "చిరునామా"],
  "Access": ["पहुंच", "యాక్సెస్"],
  "Add branch": ["शाखा जोड़ें", "శాఖను జోడించండి"],
  "Branch name": ["शाखा का नाम", "శాఖ పేరు"],
  "Edit branch": ["शाखा संपादित करें", "శాఖను సవరించండి"],
  "Edit": ["संपादित करें", "సవరించండి"],
  "Pause": ["रोकें", "నిలిపివేయండి"],
  "Activate": ["सक्रिय करें", "ప్రారంభించండి"],
  "WORKSPACE CONTROL": ["कार्यक्षेत्र नियंत्रण", "కార్యస్థల నియంత్రణ"],
  "Close dialog": ["डायलॉग बंद करें", "డైలాగ్‌ను మూసివేయండి"],
  "Select…": ["चुनें…", "ఎంచుకోండి…"],
  "Cancel": ["रद्द करें", "రద్దు చేయండి"],
  "Saving…": ["सहेजा जा रहा है…", "సేవ్ అవుతోంది…"],
  "Save changes": ["बदलाव सहेजें", "మార్పులను సేవ్ చేయండి"],
  "Redeemed": ["इस्तेमाल किए गए", "ఉపయోగించినవి"],
  "Conversion": ["उपयोग दर", "వినియోగ రేటు"],
  "Set a campaign name when creating a scratch card. Cards with the same name in a business are reported together.": ["स्क्रैच कार्ड बनाते समय अभियान का नाम दें। व्यवसाय में एक नाम वाले कार्ड एक साथ रिपोर्ट किए जाते हैं।", "స్క్రాచ్ కార్డ్ సృష్టించేటప్పుడు ప్రచారం పేరు ఇవ్వండి. వ్యాపారంలో ఒకే పేరు ఉన్న కార్డులు కలిపి నివేదించబడతాయి."],
  "REWARD PREVIEW": ["इनाम पूर्वावलोकन", "బహుమతి ప్రివ్యూ"],
  "Scratch-card preview": ["स्क्रैच-कार्ड पूर्वावलोकन", "స్క్రాచ్ కార్డ్ ప్రివ్యూ"],
  "Close preview": ["पूर्वावलोकन बंद करें", "ప్రివ్యూను మూసివేయండి"],
  "Preview only. Viewing this card does not use the coupon or change its status.": ["यह केवल पूर्वावलोकन है। कार्ड देखने से कूपन इस्तेमाल नहीं होगा और उसकी स्थिति नहीं बदलेगी।", "ఇది ప్రివ్యూ మాత్రమే. కార్డ్‌ను చూడటం వల్ల కూపన్ ఉపయోగించబడదు, దాని స్థితి మారదు."],
  "Card language": ["कार्ड की भाषा", "కార్డ్ భాష"],
  "Changes only the card, not the dashboard. Default text is translated; enter custom messages in your chosen language.": ["केवल कार्ड बदलता है, डैशबोर्ड नहीं। डिफ़ॉल्ट संदेश का अनुवाद होता है; अपना संदेश चुनी हुई भाषा में लिखें।", "కార్డ్ మాత్రమే మారుతుంది, డాష్‌బోర్డ్ కాదు. డిఫాల్ట్ సందేశం అనువదించబడుతుంది; మీ సందేశాన్ని ఎంచుకున్న భాషలో రాయండి."],
  "Campaign name": ["अभियान का नाम", "ప్రచారం పేరు"],
  "e.g. Diwali rewards": ["जैसे दिवाली इनाम", "ఉదా. దీపావళి బహుమతులు"],
  "Expiry date (optional)": ["समाप्ति तारीख (वैकल्पिक)", "గడువు తేదీ (ఐచ్ఛికం)"],
  "Each link can reveal its reward once. Campaigns and branches help you track your results.": ["हर लिंक एक बार इनाम दिखा सकता है। अभियान और शाखाएँ नतीजों पर नज़र रखने में मदद करते हैं।", "ప్రతి లింక్ బహుమతిని ఒక్కసారి మాత్రమే చూపిస్తుంది. ప్రచారాలు, శాఖలు మీ ఫలితాలను గమనించడానికి సహాయపడతాయి."],
  "Share link": ["साझा लिंक", "షేర్ లింక్"],
  "Select the share link and copy it manually.": ["साझा लिंक चुनकर खुद कॉपी करें।", "షేర్ లింక్‌ను ఎంచుకుని స్వయంగా కాపీ చేయండి."],
  "Please complete all required fields.": ["कृपया सभी ज़रूरी फ़ील्ड भरें।", "దయచేసి అవసరమైన అన్ని వివరాలను నింపండి."],
  "Choose an expiry date in the future.": ["भविष्य की समाप्ति तारीख चुनें।", "భవిష్యత్తులోని గడువు తేదీని ఎంచుకోండి."],
  "Choose an active branch for this business.": ["इस व्यवसाय की सक्रिय शाखा चुनें।", "ఈ వ్యాపారంలోని క్రియాశీల శాఖను ఎంచుకోండి."],
  "Branch name is required.": ["शाखा का नाम ज़रूरी है।", "శాఖ పేరు అవసరం."],
  "Branch not found.": ["शाखा नहीं मिली।", "శాఖ కనబడలేదు."],
  "Invalid branch status.": ["शाखा की स्थिति सही नहीं है।", "శాఖ స్థితి చెల్లదు."],
  "Administrator permission is required.": ["व्यवस्थापक की अनुमति ज़रूरी है।", "నిర్వాహకుడి అనుమతి అవసరం."],
  "Access to another business is denied.": ["दूसरे व्यवसाय की पहुंच की अनुमति नहीं है।", "మరో వ్యాపారానికి యాక్సెస్ అనుమతించబడదు."],
  "Business access is paused.": ["व्यवसाय की पहुंच रोकी गई है।", "వ్యాపార యాక్సెస్ నిలిపివేయబడింది."],
  "This business is paused.": ["यह व्यवसाय रुका हुआ है।", "ఈ వ్యాపారం నిలిపివేయబడింది."],
  "Card creation is paused by the administrator.": ["व्यवस्थापक ने कार्ड बनाना रोका है।", "నిర్వాహకుడు కార్డుల సృష్టిని నిలిపివేశారు."],
  "Viewer accounts cannot create scratch cards.": ["दर्शक खाते स्क्रैच कार्ड नहीं बना सकते।", "వీక్షకుల ఖాతాలు స్క్రాచ్ కార్డులను సృష్టించలేవు."],
  "Viewer accounts cannot change cards.": ["दर्शक खाते कार्ड नहीं बदल सकते।", "వీక్షకుల ఖాతాలు కార్డులను మార్చలేవు."],
  "Card not found.": ["कार्ड नहीं मिला।", "కార్డ్ కనబడలేదు."],
  "Redeemed cards cannot be changed.": ["इस्तेमाल किए गए कार्ड नहीं बदले जा सकते।", "ఉపయోగించిన కార్డులను మార్చలేరు."],
  "This card has already been redeemed.": ["यह कार्ड पहले ही इस्तेमाल हो चुका है।", "ఈ కార్డ్ ఇప్పటికే ఉపయోగించబడింది."],
  "This coupon code already exists. Choose another code or leave it blank.": ["यह कूपन कोड पहले से मौजूद है। दूसरा कोड चुनें या खाली छोड़ें।", "ఈ కూపన్ కోడ్ ఇప్పటికే ఉంది. మరో కోడ్‌ను ఎంచుకోండి లేదా ఖాళీగా ఉంచండి."],
  "Another update is in progress. Please retry.": ["एक और बदलाव जारी है। कृपया फिर कोशिश करें।", "మరో నవీకరణ జరుగుతోంది. దయచేసి మళ్లీ ప్రయత్నించండి."],
  "Unable to complete request.": ["अनुरोध पूरा नहीं हो सका।", "అభ్యర్థనను పూర్తి చేయలేకపోయాం."],
  "Something went wrong.": ["कुछ गलत हुआ।", "ఏదో సమస్య వచ్చింది."],
  "{resource} limit reached ({maximum}). Contact your administrator.": ["{resource} की सीमा पूरी हो गई ({maximum})। व्यवस्थापक से संपर्क करें।", "{resource} పరిమితి చేరుకుంది ({maximum}). మీ నిర్వాహకుడిని సంప్రదించండి."],
  "card": ["कार्ड", "కార్డ్"],
  "branch": ["शाखा", "శాఖ"],
  "account": ["खाता", "ఖాతా"],
  "Failed to fetch": ["सर्वर से संपर्क नहीं हो सका।", "సర్వర్‌ను సంప్రదించలేకపోయాం."],
  "We couldn't connect to the server. Please check your internet connection and try again in a moment. (Error SC-NET-01)": ["हम सर्वर से कनेक्ट नहीं कर सके। कृपया अपना इंटरनेट कनेक्शन जाँचें और थोड़ी देर में फिर कोशिश करें। (Error SC-NET-01)", "సర్వర్‌కు కనెక్ట్ చేయలేకపోయాం. దయచేసి మీ ఇంటర్నెట్ కనెక్షన్ తనిఖీ చేసి కాసేపట్లో మళ్లీ ప్రయత్నించండి. (Error SC-NET-01)"],
  "The server sent an unexpected reply. Please try again in a moment. (Error SC-API-02)": ["सर्वर से अनपेक्षित जवाब मिला। कृपया थोड़ी देर में फिर कोशिश करें। (Error SC-API-02)", "సర్వర్ నుంచి ఊహించని స్పందన వచ్చింది. దయచేసి కాసేపట్లో మళ్లీ ప్రయత్నించండి. (Error SC-API-02)"],
};

export function workspaceTranslator(language = "en", structureMode = "brand") {
  const index = { hi: 0, te: 1 }[language];
  return function translate(text, values = {}) {
    const limit = typeof text === "string" && text.match(/^(card|branch|account) limit reached \((\d+)\)\. Contact your administrator\.$/);
    if (limit) return translate("{resource} limit reached ({maximum}). Contact your administrator.", {
      resource: translate(limit[1]), maximum: limit[2],
    });
    const localized = copy[text]?.[index];
    const translated = localized || text;
    const populated = typeof translated === "string"
      ? translated.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match)
      : translated;
    if (typeof populated !== "string") return populated;
    if (structureMode === "brand-only") return populated
      .replace(/शाखाओं/g, "ब्रांडों").replace(/शाखाएँ/g, "ब्रांड").replace(/शाखाएं/g, "ब्रांड")
      .replace(/शाखा/g, "ब्रांड")
      .replace(/శాఖలను/g, "బ్రాండ్‌లను").replace(/శాఖల్లో/g, "బ్రాండ్‌లలో")
      .replace(/శాఖలు/g, "బ్రాండ్‌లు").replace(/శాఖల/g, "బ్రాండ్‌ల")
      .replace(/శాఖను/g, "బ్రాండ్‌ను").replace(/శాఖకు/g, "బ్రాండ్‌కు")
      .replace(/శాఖలో/g, "బ్రాండ్‌లో").replace(/శాఖ/g, "బ్రాండ్")
      .replace(/\bBRANCHES\b/g, "BRANDS").replace(/\bBRANCH\b/g, "BRAND")
      .replace(/\bBranches\b/g, "Brands").replace(/\bBranch\b/g, "Brand")
      .replace(/\bbranches\b/g, "brands").replace(/\bbranch\b/g, "brand");
    // A Department only workspace calls its single level of units departments.
    if (structureMode === "department-only") return populated
      .replace(/शाखाओं/g, "विभागों").replace(/शाखाएँ/g, "विभाग").replace(/शाखाएं/g, "विभाग")
      .replace(/शाखा/g, "विभाग")
      .replace(/శాఖలను/g, "విభాగాలను").replace(/శాఖల్లో/g, "విభాగాల్లో")
      .replace(/శాఖలు/g, "విభాగాలు").replace(/శాఖల/g, "విభాగాల")
      .replace(/శాఖను/g, "విభాగాన్ని").replace(/శాఖకు/g, "విభాగానికి")
      .replace(/శాఖలో/g, "విభాగంలో").replace(/శాఖ/g, "విభాగం")
      .replace(/\bBRANCHES\b/g, "DEPARTMENTS").replace(/\bBRANCH\b/g, "DEPARTMENT")
      .replace(/\bBranches\b/g, "Departments").replace(/\bBranch\b/g, "Department")
      .replace(/\bbranches\b/g, "departments").replace(/\bbranch\b/g, "department");
    if (!["brand", "brand-department", "branch-department"].includes(structureMode)) return populated;
    const brandParent = structureMode !== "branch-department";
    // New brand-setting copy uses the current terminology already.
    if (/\bbrands?\b/i.test(text)) return populated;
    // Persisted/API field names remain unchanged for backwards compatibility.
    // In the product language, a physical place is now a Brand and the
    // Sales/Service unit inside it is a Department.
    if (language === "hi" && localized) {
      const swapped = populated
      .replace(/विभागों/g, "__JC_HI_BRANCHES__")
      .replace(/विभाग/g, "__JC_HI_BRANCH__")
      .replace(/शाखाओं/g, "विभागों")
      .replace(/शाखाएँ/g, "विभाग")
      .replace(/शाखा/g, "विभाग")
      .replace(/__JC_HI_BRANCHES__/g, "शाखाओं")
      .replace(/__JC_HI_BRANCH__/g, "शाखा");
      return brandParent ? swapped.replace(/शाखाओं/g, "ब्रांडों")
        .replace(/शाखाएँ/g, "ब्रांड").replace(/शाखा/g, "ब्रांड") : swapped;
    }
    if (language === "te" && localized) {
      const swapped = populated
      .replace(/విభాగాలను/g, "__JC_TE_BRANCHES_ACC__")
      .replace(/విభాగాల్లో/g, "__JC_TE_BRANCHES_IN__")
      .replace(/విభాగాలు/g, "__JC_TE_BRANCHES__")
      .replace(/విభాగాల/g, "__JC_TE_BRANCHES_GEN__")
      .replace(/విభాగాన్ని/g, "__JC_TE_BRANCH_ACC__")
      .replace(/విభాగానికి/g, "__JC_TE_BRANCH_TO__")
      .replace(/విభాగంలో/g, "__JC_TE_BRANCH_IN__")
      .replace(/విభాగం/g, "__JC_TE_BRANCH__")
      .replace(/శాఖలను/g, "విభాగాలను")
      .replace(/శాఖల్లో/g, "విభాగాల్లో")
      .replace(/శాఖలు/g, "విభాగాలు")
      .replace(/శాఖల/g, "విభాగాల")
      .replace(/శాఖను/g, "విభాగాన్ని")
      .replace(/శాఖకు/g, "విభాగానికి")
      .replace(/శాఖలో/g, "విభాగంలో")
      .replace(/శాఖ/g, "విభాగం")
      .replace(/__JC_TE_BRANCHES_ACC__/g, "శాఖలను")
      .replace(/__JC_TE_BRANCHES_IN__/g, "శాఖల్లో")
      .replace(/__JC_TE_BRANCHES__/g, "శాఖలు")
      .replace(/__JC_TE_BRANCHES_GEN__/g, "శాఖల")
      .replace(/__JC_TE_BRANCH_ACC__/g, "శాఖను")
      .replace(/__JC_TE_BRANCH_TO__/g, "శాఖకు")
      .replace(/__JC_TE_BRANCH_IN__/g, "శాఖలో")
      .replace(/__JC_TE_BRANCH__/g, "శాఖ");
      return brandParent ? swapped.replace(/శాఖలను/g, "బ్రాండ్‌లను")
      .replace(/శాఖల్లో/g, "బ్రాండ్‌లలో")
      .replace(/శాఖలు/g, "బ్రాండ్‌లు")
      .replace(/శాఖల/g, "బ్రాండ్‌ల")
      .replace(/శాఖను/g, "బ్రాండ్‌ను")
      .replace(/శాఖకు/g, "బ్రాండ్‌కు")
      .replace(/శాఖలో/g, "బ్రాండ్‌లో")
      .replace(/శాఖ/g, "బ్రాండ్") : swapped;
    }
    const swapped = populated
      .replace(/\bDEPARTMENTS\b/g, "__JC_UPPER_BRANCHES__")
      .replace(/\bDEPARTMENT\b/g, "__JC_UPPER_BRANCH__")
      .replace(/\bDepartments\b/g, "__JC_BRANCHES__")
      .replace(/\bDepartment\b/g, "__JC_BRANCH__")
      .replace(/\bdepartments\b/g, "__jc_branches__")
      .replace(/\bdepartment\b/g, "__jc_branch__")
      .replace(/\bBRANCHES\b/g, "DEPARTMENTS")
      .replace(/\bBRANCH\b/g, "DEPARTMENT")
      .replace(/\bBranches\b/g, "Departments")
      .replace(/\bBranch\b/g, "Department")
      .replace(/\bbranches\b/g, "departments")
      .replace(/\bbranch\b/g, "department");
    return swapped
      .replace(/__JC_UPPER_BRANCHES__/g, brandParent ? "BRANDS" : "BRANCHES")
      .replace(/__JC_UPPER_BRANCH__/g, brandParent ? "BRAND" : "BRANCH")
      .replace(/__JC_BRANCHES__/g, brandParent ? "Brands" : "Branches")
      .replace(/__JC_BRANCH__/g, brandParent ? "Brand" : "Branch")
      .replace(/__jc_branches__/g, brandParent ? "brands" : "branches")
      .replace(/__jc_branch__/g, brandParent ? "brand" : "branch");
  };
}

export const WorkspaceLocale = createContext(workspaceTranslator());
export const useWorkspaceText = () => useContext(WorkspaceLocale);
