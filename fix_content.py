import codecs

file_path = "src/i18n/content.js"

with codecs.open(file_path, "r", "utf-8", errors="ignore") as f:
    text = f.read()

# Find the start of the corrupted block
idx = text.find("// Additional Hindi Features & Innovation Items")
if idx != -1:
    text = text[:idx]

append_text = """// Additional Hindi Features & Innovation Items
CONTENT.hi.features.items[0] = { icon: '👁️', cls: 'fi-orange', title: 'कंप्यूटर विज़न डिटेक्शन', desc: 'डिटेक्शन मॉडल वास्तविक समय में विभिन्न प्रकाश और एंगल में उत्पादों की पहचान करता है।', chips: ['YOLO', 'FAISS SKU', 'OpenCV'], chipClasses: ['chip', 'chip', 'chip'] };
CONTENT.hi.features.items[1] = { icon: '📐', cls: 'fi-green', title: 'प्लेनोग्राम अनुपालन', desc: 'शेल्फ लेआउट के विरुद्ध सटीक ज्यामितीय मिलान। यह अनधिकृत उत्पादों और लापता वस्तुओं की पहचान करता है।', chips: ['JSON Layout', 'Row Alignment', 'High Precision'], chipClasses: ['chip chip-green', 'chip chip-green', 'chip chip-green'] };
CONTENT.hi.features.items[2] = { icon: '📈', cls: 'fi-blue', title: 'मांग पूर्वानुमान', desc: 'बिक्री, प्रचार, मौसम और स्थानीय घटनाओं के आधार पर SKU मांग की भविष्यवाणी करने के लिए Prophet + LightGBM मॉडल।', chips: ['Prophet', 'LightGBM', 'WMAPE'], chipClasses: ['chip chip-blue', 'chip chip-blue', 'chip chip-blue'] };
CONTENT.hi.features.items[3] = { icon: '🚨', cls: 'fi-red', title: 'रीयल-टाइम अलर्ट इंजन', desc: 'राजस्व-जागरूक प्राथमिकता के साथ Redis Streams अलर्ट सिस्टम। यह डैशबोर्ड और ईमेल पर मिनटों में सूचित करता है।', chips: ['Redis Streams', '<5 min SLA'], chipClasses: ['chip', 'chip'] };
CONTENT.hi.features.items[4] = { icon: '⚡', cls: 'fi-yellow', title: 'पूर्वानुमानित स्टॉकआउट इंटेलिजेंस', desc: 'मांग की भविष्यवाणी के साथ वर्तमान शेल्फ स्थिति को मिलाकर सिस्टम यह अनुमान लगाता है कि स्टॉक कब खत्म होगा।', chips: ['Proactive', 'Revenue-Aware'], chipClasses: ['chip chip-yellow', 'chip chip-yellow'] };
CONTENT.hi.features.items[5] = { icon: '🔮', cls: 'fi-purple', title: 'परिदृश्य सिमुलेशन', desc: 'एक व्हाट-इफ इंजन प्रबंधकों को अनुमानित नुकसान देखने की अनुमति देता है यदि कोई वस्तु दोबारा नहीं भरी जाती है।', chips: ['What-If', 'Unique Feature'], chipClasses: ['chip chip-purple', 'chip chip-purple'] };

CONTENT.hi.innovation.items[0] = { num: '01', title: 'पूर्वानुमानित स्टॉकआउट, प्रतिक्रियाशील नहीं', desc: 'स्टॉक खत्म होने के बाद अलर्ट करने के बजाय, यह अनुमान लगाने के लिए कि स्टॉक कब खत्म होगा हम पूर्वानुमान के साथ शेल्फ स्थिति को जोड़ते हैं।', fullWidth: false };
CONTENT.hi.innovation.items[1] = { num: '02', title: 'राजस्व-जागरूक अलर्ट प्राथमिकता', desc: 'प्रत्येक अलर्ट में अगले कुछ घंटों में जोखिम में राजस्व शामिल होता है ताकि कर्मचारी जान सकें कि पहले क्या महत्वपूर्ण है।', fullWidth: false };

Object.assign(CONTENT.hi.forecasting || {}, {
  sub: 'ऐतिहासिक पीओएस डेटा, मौसम, प्रचार और बाहरी कारकों पर प्रशिक्षित एक एन्सेम्बल मॉडल स्वचालित रूप से प्रति SKU इष्टतम पुन: आदेश मात्रा की गणना करता है।',
  metricsLabels: ['औसत पूर्ण त्रुटि (MAE)', 'रूट मीन स्क्वायर त्रुटि (RMSE)', 'अद्वितीय प्रशिक्षित SKUs', 'प्रशिक्षण नमूने'],
  metricSuffixes: [' इकाइयां', ' इकाइयां', ' SKUs', 'k पंक्तियाँ'],
  viewing: 'देखा जा रहा है',
  hoverHint: 'उत्पाद प्रति विस्तृत विश्लेषण के लिए बार्स पर होवर करें',
  noReplenishment: '✅ शेल्फ स्थिति इष्टतम है। किसी पुनःपूर्ति की आवश्यकता नहीं है।',
  legendHigh: 'उच्च = स्टॉक < 50% रीऑर्डर स्तर',
  legendMedium: 'मध्यम = रीऑर्डर थ्रेशोल्ड से नीचे स्टॉक'
});
CONTENT.hi.chartHints = CONTENT.hi.chartHints || {};
CONTENT.hi.chartHints.explain = 'इस चार्ट को समझाएं';


// Additional Gujarati Features & Innovation Items
CONTENT.gu.features.items[0] = { icon: '👁️', cls: 'fi-orange', title: 'કમ્પ્યુટર વિઝન ડિટેક્શન', desc: 'YOLO-સંચાલિત શેલ્ફ વિશ્લેષણ વાસ્તવિક સમયમાં વિવિધ લાઇટિંગ, એંગલ અને અવરોધોમાં ઉત્પાદનની હાજરી, સ્ટોક સ્તર અને SKU ઓળખ શોધે છે.', chips: ['YOLO', 'FAISS SKU', 'OpenCV'], chipClasses: ['chip', 'chip', 'chip'] };
CONTENT.gu.features.items[1] = { icon: '📐', cls: 'fi-green', title: 'પ્લેનોગ્રામ પાલન', desc: 'ઇચ્છિત શેલ્ફ લેઆઉટ સામે સ્લોટ-બાય-સ્લોટ ભૌમિતિક મેચિંગ. તે સમજૂતી સાથે ગેરરીતિઓ, અનધિકૃત ઉત્પાદનો અને ખૂટતી વસ્તુઓને ઓળખે છે.', chips: ['JSON Layout', 'Row Alignment', 'High Precision'], chipClasses: ['chip chip-green', 'chip chip-green', 'chip chip-green'] };
CONTENT.gu.features.items[2] = { icon: '📈', cls: 'fi-blue', title: 'માંગની આગાહી', desc: 'WMAPE ટ્રેકિંગ સાથે SKU માંગની આગાહી કરવા માટે વેચાણ, પ્રમોશન, હવામાન અને સ્થાનિક ઇવેન્ટ્સ પર પ્રશિક્ષિત પ્રોફેટ + લાઇટજીબીએમ સમય-શ્રેણી મોડેલિંગ.', chips: ['Prophet', 'LightGBM', 'WMAPE'], chipClasses: ['chip chip-blue', 'chip chip-blue', 'chip chip-blue'] };
CONTENT.gu.features.items[3] = { icon: '🚨', cls: 'fi-red', title: 'રીઅલ-ટાઇમ એલર્ટ સિસ્ટમ', desc: 'આવક-જાગૃત પ્રાધાન્યતા સાથે ઍલર્ટ્સ. તે સ્ટાફને ડેશબોર્ડ, મોબાઇલ અને ઇમેઇલ પર મિનિટોમાં સૂચિત કરે છે.', chips: ['Redis Streams', '<5 min SLA'], chipClasses: ['chip', 'chip'] };
CONTENT.gu.features.items[4] = { icon: '⚡', cls: 'fi-yellow', title: 'સ્ટોકઆઉટની આગાહી', desc: 'માંગની આગાહી સાથે વર્તમાન શેલ્ફ સ્થિતિને જોડીને સિસ્ટમ સ્ટોક ક્યારે સમાપ્ત થશે તેની આગાહી કરે છે.', chips: ['Proactive', 'Revenue-Aware'], chipClasses: ['chip chip-yellow', 'chip chip-yellow'] };
CONTENT.gu.features.items[5] = { icon: '🔮', cls: 'fi-purple', title: 'સિનેરિયો સિમ્યુલેશન', desc: 'જો SKU ફરીથી સ્ટોક કરવામાં ન આવે તો સંભવિત નુકસાનનો અંદાજ લગાવવા માટે મેનેજરો માટે વોટ-ઇફ એન્જિન.', chips: ['What-If', 'Unique Feature'], chipClasses: ['chip chip-purple', 'chip chip-purple'] };

CONTENT.gu.innovation.items[0] = { num: '01', title: 'પ્રતિક્રિયાત્મક નહીં, અનુમાનિત', desc: 'સ્ટોકઆઉટ પછી ફક્ત જાણ કરવાને બદલે, વસ્તુઓ ક્યારે સમાપ્ત થશે તેની આગાહી કરવા માટે અમે વર્તમાન શેલ્ફ સ્થિતિ અને માંગના અંદાજોને જોડીએ છીએ.', fullWidth: false };
CONTENT.gu.innovation.items[1] = { num: '02', title: 'આવક આધારિત ચેતવણી પ્રાધાન્યતા', desc: 'દરેક ચેતવણીમાં આવતા થોડા કલાકોમાં જોખમમાં રહેલી આવકનો સમાવેશ થાય છે જેથી સ્ટાફ જાણે કે શું મહત્વનું છે.', fullWidth: false };

Object.assign(CONTENT.gu.forecasting || {}, {
  sub: 'ઐતિહાસિક POS ડેટા, હવામાન, પ્રમોશન અને બાહ્ય પરિબળો પર પ્રશિક્ષિત પ્રોફેટ + લાઇટજીબીએમ મોડેલ આપમેળે દરેક SKU દીઠ શ્રેષ્ઠ પુનઃક્રમાંકન જથ્થાની ગણતરી કરે છે.',
  metricsLabels: ['સરેરાશ ભૂલ (MAE)', 'મૂળ સ. ભૂ. (RMSE)', 'અનોખા SKUs', 'તાલીમ નમૂના'],
  metricSuffixes: [' એકમ', ' એકમ', ' SKUs', 'k પંક્તિ'],
  viewing: 'જોઈ રહ્યા છીએ',
  hoverHint: 'ઉત્પાદન દીઠ વિગતવાર વિશ્લેષણ માટે બાર પર હોવર કરો',
  noReplenishment: '✅ શેલ્ફ સ્થિતિ શ્રેષ્ઠ છે. કોઈ પુનઃપૂર્તિની જરૂર નથી.',
  legendHigh: 'ઉચ્ચ = સ્ટોક < 50% પુનઃઓર્ડર સ્તર',
  legendMedium: 'મધ્યમ = ફરીથી ઓર્ડર થ્રેશોલ્ડથી નીચે સ્ટોક'
});
CONTENT.gu.chartHints = CONTENT.gu.chartHints || {};
CONTENT.gu.chartHints.explain = 'આ ચાર્ટ સમજાવો';

export function getContentForLanguage(language) {
  return CONTENT[language] || CONTENT.en;
}
"""

with codecs.open(file_path, "w", "utf-8") as f:
    f.write(text + append_text)
