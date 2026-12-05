const LANGUAGE_KEY = "masar-transport-language";
const TRANSLATIONS = Object.freeze({
  "عَالَمُ الشَّمَالِ لإدارة النقل": "North World Transport Management",
  "عَالَمُ الشَّمَالِ | إدارة النقل والحاويات": "North World | Transport & Container Management",
  "عَالَمُ الشَّمَالِ - الصفحة الرئيسية": "North World - Home",
  "عَالَمُ الشَّمَالِ": "North World",
  "إدارة النقل والحاويات": "Transport & Container Management",
  "إدارة النقل": "Transport Management",
  "إدارة العمليات": "Operations Management",
  "مدير النظام": "System Administrator",
  "الرئيسية": "Home",
  "القائمة الرئيسية": "Main Menu",
  "لوحة التحكم": "Dashboard",
  "استعلام الفسح": "Clearance Lookup",
  "إعادة الفارغ": "Empty Return",
  "تذاكر وفواتير إعادة الفارغ": "Empty Return Appointments & Invoices",
  "ارفع تذكرة الموعد وفاتورة إعادة الفارغ لاستخراج بياناتهما ومراجعتهما، ثم اربط الفاتورة برحلة مطابقة لإدراج تكلفتها في فاتورة العميل.": "Upload the empty return appointment ticket and invoice to extract and review their details, then link the invoice to a matching trip to include its cost on the customer invoice.",
  "رفع ملفات PDF": "Upload PDF Files",
  "يجب رفع تذكرة الموعد والفاتورة معاً. تتم قراءة النص محلياً على الخادم ولا تُقبل ملفات PDF المصورة ضوئياً.": "Upload both the appointment ticket and invoice. Text is extracted locally on the server; scanned PDFs are not supported.",
  "تذكرة موعد إعادة الفارغ (PDF)": "Empty Return Appointment Ticket (PDF)",
  "فاتورة إعادة الفارغ (PDF)": "Empty Return Invoice (PDF)",
  "الشركة الصادر لها موعد إعادة الفارغ": "Company the Empty Return Appointment Was Issued For",
  "اختر الشركة من معلومات الشركات": "Select a company from Company Information",
  "اختر شركة مسجلة من معلومات الشركات. إذا لم تظهر، أضفها من شاشة الشركات؛ وتُحدد تلقائياً عند العثور على رحلة مطابقة للحاوية.": "Select a company in Company Information. If it is not listed, add it on the Companies screen; it is selected automatically when a matching trip is found.",
  "اختر شركة مسجلة من شاشة معلومات الشركات.": "Select a company registered in Company Information.",
  "الشركة المختارة لا تطابق الشركة المرتبطة بالرحلة.": "The selected company does not match the company linked to this trip.",
  "ملف PDF نصي، حتى 5 MB.": "Text-based PDF, up to 5 MB.",
  "أدخل رقم جوال سعودي صحيحاً بصيغة 9665xxxxxxxx.": "Enter a valid Saudi mobile number in 9665xxxxxxxx format.",
  "استخراج البيانات للمراجعة": "Extract Data for Review",
  "بيانات تذكرة الموعد": "Appointment Ticket Details",
  "بيانات الفاتورة": "Invoice Details",
  "رقم مرجع الموعد": "Appointment Reference",
  "تاريخ الموعد": "Appointment Date",
  "وقت الموعد": "Appointment Time",
  "الميناء": "Port",
  "المنطقة / البوابة": "Zone / Gate",
  "حاوية الموعد": "Appointment Container",
  "لوحة المركبة": "Vehicle Plate",
  "السائق": "Driver",
  "جوال السائق": "Driver Mobile",
  "رقم الفاتورة": "Invoice Number",
  "الرقم الداخلي": "Internal Number",
  "مرجع الموعد في الفاتورة": "Appointment Reference on Invoice",
  "حاوية الفاتورة": "Invoice Container",
  "تاريخ السداد": "Payment Date",
  "آخر موعد للسداد": "Payment Deadline",
  "المبلغ قبل الضريبة (ريال)": "Subtotal Before VAT (SAR)",
  "نسبة الضريبة %": "VAT Rate %",
  "مبلغ الضريبة (ريال)": "VAT Amount (SAR)",
  "الإجمالي (ريال)": "Total (SAR)",
  "ربط برحلة غير مفوترة": "Link to an Unbilled Trip",
  "إجمالي التكلفة قبل الضريبة كما في الفاتورة (ريال)": "Total Cost Before VAT as Shown on Invoice (SAR)",
  "تكلفة المورد قبل الضريبة": "Supplier Cost Before VAT",
  "تُدرج تكلفة الفاتورة قبل الضريبة للرحلة المرتبطة تلقائياً كبند في فاتورة العميل.": "The pre-VAT invoice cost is automatically added as a line item to the linked trip's customer invoice.",
  "تُدرج تكلفة فاتورة المورد قبل الضريبة كبند في فاتورة العميل، ثم تُحسب ضريبة العميل.": "The supplier invoice cost before VAT is added as a line item to the customer invoice, then customer VAT is calculated.",
  "تظهر الرحلات التي تطابق حاوية الفاتورة فقط. عند اختلاف بيانات الموعد والفاتورة، راجع التنبيه واختر الربط يدوياً.": "Only trips matching the invoice container are listed. If appointment and invoice details differ, review the warning and link manually.",
  "حفظ دون ربط برحلة": "Save Without Linking to a Trip",
  "حفظ الموعد والفاتورة": "Save Appointment and Invoice",
  "إلغاء المراجعة": "Cancel Review",
  "سجل مواعيد وفواتير إعادة الفارغ": "Empty Return Appointments and Invoices",
  "الفواتير المرتبطة برحلة غير مفوترة تُدرج تلقائياً كبند في فاتورة العميل.": "Invoices linked to an unbilled trip are automatically added as a line item on the customer invoice.",
  "مرجع الموعد": "Appointment Reference",
  "رقم الفاتورة / المرجع": "Invoice Number / Reference",
  "المبلغ قبل الضريبة": "Subtotal Before VAT",
  "الرحلة / حالة الفوترة": "Trip / Billing Status",
  "ربط الرحلة": "Link Trip",
  "حفظ الربط": "Save Link",
  "مرفقات إعادة الفارغ": "Empty Return Attachments",
  "لا توجد مواعيد وفواتير إعادة فارغ محفوظة.": "No empty return appointments or invoices are saved.",
  "جارٍ استخراج بيانات PDF...": "Extracting PDF data...",
  "تحقق من ملفات PDF: الحد 5 MB للملف و8 MB للمجموع.": "Check the PDF files: 5 MB per file and 8 MB total.",
  "أعد استخراج البيانات بعد تغيير ملفات PDF.": "Re-extract the data after changing the PDF files.",
  "استخراج بيانات PDF": "Extract PDF Data",
  "بيانات الموعد والفاتورة غير متطابقة": "Appointment and invoice details do not match",
  "المرجع أو الحاوية مختلفان بين المستندين. لم يتم الربط تلقائياً؛ راجع البيانات واختر الرحلة يدوياً بعد مطابقة حاوية الفاتورة.": "The appointment reference or container differs between the documents. No automatic link was made; review the data and manually select a trip only if its container matches the invoice.",
  "لا توجد رحلة غير مفوترة تطابق حاوية الفاتورة.": "No unbilled trip matches the invoice container.",
  "غير مرتبطة": "Not linked",
  "مرتبطة برحلة": "Linked to trip",
  "مفوترة": "Invoiced",
  "تم استخراج البيانات. راجعها قبل الحفظ.": "Data extracted. Review it before saving.",
  "تم حفظ موعد وفاتورة إعادة الفارغ.": "Empty return appointment and invoice saved.",
  "تم حفظ الفاتورة دون ربط رحلة لأن مرجع الموعد مختلف في المستندين.": "The invoice was saved without linking a trip because the appointment references differ between the documents.",
  "تم تحديث ربط الرحلة.": "Trip link updated.",
  "تعذر العثور على سجل إعادة الفارغ.": "Could not find the empty return record.",
  "لا يمكن تعديل أو حذف فاتورة إعادة الفارغ بعد فوترة الرحلة.": "An empty-return invoice cannot be edited or deleted after its trip has been invoiced.",
  "فواتير إعادة الفارغ غير المرتبطة برحلات": "Empty-return invoices not linked to trips",
  "حدد الفواتير المطلوب إضافتها إلى فاتورة العميل.": "Select the invoices to include on the customer invoice.",
  "لا توجد فواتير إعادة فارغ غير مفوترة.": "There are no unbilled empty-return invoices.",
  "لا توجد رحلات غير مفوترة لهذه الشركة": "This company has no unbilled trips",
  "يوجد فواتير إعادة فارغ غير مرتبطة؛ حدد الفواتير لإصدارها": "Unlinked empty-return invoices are available; select them to issue an invoice",
  "حدد رحلة أو فاتورة إعادة فارغ واحدة على الأقل لإصدار الفاتورة.": "Select at least one trip or empty-return invoice to issue the invoice.",
  "تم تحديث فاتورة إعادة الفارغ.": "Empty-return invoice updated.",
  "هل تريد حذف فاتورة إعادة الفارغ رقم ": "Delete empty-return invoice number ",
  "تم حذف فاتورة إعادة الفارغ ومرفقاتها.": "Empty-return invoice and its attachments deleted.",
  "حفظ تعديلات الفاتورة": "Save Invoice Changes",
  "إلغاء التعديل": "Cancel Edit",
  "أدخل ملفي PDF المطلوبين.": "Select both required PDF files.",
  "تم حفظ الفاتورة دون ربط رحلة لأن المرجع أو الحاوية لا يتطابقان بين المستندين.": "Invoice saved without linking a trip because the appointment reference or container differs between documents.",
  "استعلام عن فسح": "Look Up Clearance",
  "إصدار وثيقة نقل": "Issue Transport Document",
  "إصدار وثيقة": "Issue Document",
  "النقل خارج الميناء": "Outside-Port Transport",
  "استيراد رحلات من Excel": "Import Trips from Excel",
  "ارفع ملف .xlsx لإضافة عدة رحلات مع تحديد بيانات الشركة والمسار والتاريخ والشاحنة والسائق لكل صف.": "Upload an .xlsx file to add multiple trips, specifying the customer, route, date, truck, and driver for each row.",
  "ملف رحلات النقل (.xlsx)": "Transport Trips Excel File (.xlsx)",
  "حتى 500 رحلة و3 MB. تُحفظ الرحلات كمسودات ما لم تحدد إرسالها للسائقين.": "Up to 500 trips and 3 MB. Trips are saved as drafts unless you choose to send them to drivers.",
  "إرسال الطلبات للسائقين بعد الاستيراد": "Send requests to drivers after importing",
  "تنزيل نموذج الرحلات": "Download Trip Template",
  "استيراد الرحلات": "Import Trips",
  "تعذر تنزيل نموذج Excel.": "Could not download the Excel template.",
  "رحلة بنجاح.": "trip(s) successfully.",
  "إدارة النقل خارج الميناء": "Outside-Port Transport Management",
  "اختر نوع عملية النقل": "Choose Transport Type",
  "حدد طريقة النقل التي تريد تسجيلها.": "Select the transport flow you want to start.",
  "نقل من الميناء": "Port Transport",
  "استعلام عن الفسح ثم إصدار وثيقة النقل كما هو معمول به حالياً.": "Look up the clearance and issue the transport document as before.",
  "نقل خارج الميناء": "Outside-Port Transport",
  "تسجيل مسار الرحلة وتعيين السائق والشاحنة.": "Record the trip route and assign a driver and truck.",
  "إغلاق": "Close",
  "أسعار الشركات": "Company Rates",
  "أسعار وتعريفة الشركات": "Company Tariff Rates",
  "الفواتير والحسابات": "Invoices & Accounts",
  "الفواتير وحسابات الشركات": "Invoices & Company Accounts",
  "إنشاء فاتورة جديدة": "Create New Invoice",
  "إصدار فاتورة جديدة": "Issue New Invoice",
  "تحليل البيانات": "Data Analytics",
  "التحليلات التشغيلية": "Operational Analytics",
  "مؤشرات العمليات المسجلة وقيمة الفواتير وحركة الشركات.": "Insights into recorded operations, invoice values, and company activity.",
  "العمليات المسجلة": "Recorded Operations",
  "غير الملغاة": "Not cancelled",
  "قيمة تعريفة العمليات": "Operations Tariff Value",
  "قبل الضريبة": "Before VAT",
  "قيمة الفواتير النشطة": "Active Invoice Value",
  "صادرة أو مسددة": "Issued or paid",
  "مبالغ الفواتير المستحقة": "Outstanding Invoice Amount",
  "فواتير غير مسددة": "Unpaid invoices",
  "مسددة": "Paid",
  "نقل داخلي": "Domestic transport",
  "نقل ميناء": "Port transport",
  "غير محدد": "Unspecified",
  "العمليات خلال آخر 6 أشهر": "Operations in the Last 6 Months",
  "حسب تاريخ إصدار الوثيقة": "By document issue date",
  "أكثر الشركات نشاطاً": "Most Active Companies",
  "أعلى خمس شركات حسب عدد العمليات": "Top five companies by operation count",
  "قيمة الفواتير حسب الحالة": "Invoice Value by Status",
  "يشمل الفواتير الصادرة والمسددة والملغاة": "Includes issued, paid, and cancelled invoices",
  "العمليات حسب نوع النقل": "Operations by Transport Type",
  "توزيع العمليات غير الملغاة": "Distribution of non-cancelled operations",
  "لا توجد بيانات كافية للتحليل.": "Not enough data for analysis.",
  "فاتورة": "Invoice",
  "قيمة الفاتورة": "Invoice value",
  "مؤشرات العمليات والفواتير": "Operations & invoice indicators",
  "فاتورة يدوية من Excel": "Manual Invoice from Excel",
  "إصدار فاتورة يدوية من Excel": "Issue Manual Invoice from Excel",
  "اختر الشركة وأدخل بيانات ملف العمليات": "Select the company and upload the operations file",
  "عمليات الفاتورة من Excel": "Invoice Operations from Excel",
  "ارفع ملفاً بأعمدة الفاتورة. أدخل بيانات العملية الأساسية، وسيحسب النظام الإجماليات والضريبة.": "Upload an invoice-columns file. Enter the operation details and the system will calculate the totals and VAT.",
  "تنزيل نموذج الفاتورة اليدوية": "Download Manual Invoice Template",
  "ملف Excel للعمليات (.xlsx)": "Operations Excel File (.xlsx)",
  "استخدم ورقة Excel الأولى، وبحد أقصى 500 عملية و3 MB.": "Use the first Excel worksheet, up to 500 operations and 3 MB.",
  "ارفع ملف Excel لمعاينة العمليات": "Upload an Excel file to preview operations",
  "عملية": "Operation",
  "الوصف": "Description",
  "من - إلى": "FROM - TO",
  "الوحدة": "Unit",
  "الكمية": "Quantity",
  "السعر": "Price",
  "الإجمالي قبل الضريبة": "Total Excl. VAT",
  "نسبة الضريبة": "VAT %",
  "مبلغ الضريبة": "VAT Amount",
  "الإجمالي": "Total",
  "عمود # تلقائي؛ اترك أعمدة الإجماليات فارغة واحذف صفوف الأمثلة قبل رفع الملف.": "The # column is automatic; leave calculated totals blank and remove example rows before uploading.",
  "أدخل الوصف، والمسار، والوحدة، والكمية، والسعر ونسبة الضريبة كرقم مثل 15. يحسب النظام الإجمالي قبل الضريبة ومبلغ الضريبة والإجمالي.": "Enter description, route, unit, quantity, price, and VAT rate as a number such as 15. The system calculates the pre-tax total, VAT amount, and total.",
  "عملية جاهزة للفوترة.": "operation(s) ready for invoicing.",
  "جارٍ معاينة العمليات...": "Previewing operations...",
  "أدخل نسبة ضريبة من 0 إلى 100.": "Enter a tax rate from 0 to 100.",
  "ارفع ملف Excel صحيحاً قبل إصدار الفاتورة.": "Upload a valid Excel file before issuing the invoice.",
  "إصدار الفاتورة اليدوية": "Issue Manual Invoice",
  "إصدار الفاتورة الضريبية الآن": "Issue Tax Invoice Now",
  "ضريبة القيمة المضافة:": "VAT:",
  "الضريبة": "VAT",
  "عدد الرحلات / العمليات": "Trips / Operations",
  "تم إصدار الفاتورة اليدوية بنجاح.": "Manual invoice issued successfully.",
  "لا توجد شركات مسجلة": "No companies are registered",
  "رحلة نقل خارج الميناء جديدة": "New Outside-Port Trip",
  "بيانات الرحلة خارج الميناء": "Outside-Port Trip Details",
  "حفظ وإرسال الطلب للسائق": "Save and Send Request to Driver",
  "حفظ فقط": "Save Only",
  "حفظ الرحلة دون إرسال الطلب للسائق": "Save Trip Without Sending the Request to the Driver",
  "حفظ الرحلة وإرسال الطلب للسائق": "Save Trip and Send the Request to the Driver",
  "محفوظة دون إرسال": "Saved Without Sending",
  "مرسل للسائق": "Sent to Driver",
  "إرسال للسائق": "Send to Driver",
  "تم إرسال الطلب للسائق بنجاح.": "The request was sent to the driver.",
  "تم حفظ الرحلة دون إرسال الطلب للسائق.": "The trip was saved without sending the request to the driver.",
  "تم حفظ الرحلة وإرسال الطلب للسائق بنجاح.": "The trip was saved and the request was sent to the driver.",
  "تعديل رحلة النقل خارج الميناء": "Edit Outside-Port Trip",
  "حفظ تعديلات الرحلة": "Save Trip Changes",
  "لا يمكن تعديل أو حذف رحلة بدأت أو أُضيفت لفاتورة أو لها مصروفات.": "Trips that have started, been invoiced, or have expenses cannot be edited or deleted.",
  "هل تريد حذف رحلة النقل خارج الميناء للشركة ": "Delete the outside-port trip for ",
  "؟ سيُعاد تعيين الشاحنة كمتاحة.": "? The truck will be released.",
  "تم تعديل بيانات رحلة النقل خارج الميناء.": "Outside-port trip updated.",
  "تم حذف رحلة النقل خارج الميناء وإتاحة الشاحنة.": "Outside-port trip deleted and the truck released.",
  "تم تسجيل رحلة النقل خارج الميناء وإرسال الطلب للسائق بنجاح!": "Outside-port trip recorded and sent to the driver.",
  "سجل عمليات النقل خارج الميناء": "Outside-Port Operations Log",
  "جدول تعريفة الأسعار المسجلة": "Tariff Rates Table",
  "سجل الفواتير الصادرة": "Issued Invoices Log",
  "الأسطول والسائقون": "Fleet & Drivers",
  "تتبع الرحلات": "Trip Tracking",
  "تتبع رحلات السائقين": "Driver Trip Tracking",
  "رحلات ملغاة": "Cancelled Trips",
  "الملغاة": "Cancelled",
  "ملغاة": "Cancelled",
  "إلغاء الرحلة": "Cancel Trip",
  "إتمام الرحلة": "Complete Trip",
  "لا يمكن إلغاء رحلة غير نشطة أو مرتبطة بفاتورة.": "Inactive or invoiced trips cannot be cancelled.",
  "لا يمكن إتمام رحلة مكتملة أو ملغاة.": "Completed or cancelled trips cannot be completed.",
  "ألغيت الرحلة": "Trip cancelled",
  "تم تحرير الشاحنة": "Truck released",
  "النقليات": "Transport",
  "الحسابات والفواتير": "Accounts and Invoices",
  "التقارير": "Reports",
  "معلومات الشركات": "Company Information",
  "من تاريخ العملية": "From operation date",
  "إلى تاريخ العملية": "To operation date",
  "من تاريخ الفسح": "From clearance date",
  "إلى تاريخ الفسح": "To clearance date",
  "ابحث باسم الشركة": "Search by company",
  "ترتيب العمليات": "Operation order",
  "الأقدم إلى الأحدث": "Oldest to newest",
  "الأحدث إلى الأقدم": "Newest to oldest",
  "تحديد كل النتائج الظاهرة": "Select all visible results",
  "عملية محددة": "selected operations",
  "ملفات PDF للدمج": "PDFs to merge",
  "أدوات PDF": "PDF Tools",
  "أدوات المستندات": "Document Tools",
  "دمج وتقسيم ملفات PDF": "Merge and Split PDF Files",
  "ادمج ملفاتك أو استخرج صفحات محددة، مباشرة على جهازك.": "Merge your files or extract selected pages, right on your device.",
  "دمج ملفات PDF": "Merge PDF Files",
  "رتّب الملفات قبل اختيارها ليكون ترتيب الصفحات كما تريد.": "Arrange the files before selecting them to control page order.",
  "ملفات PDF": "PDF Files",
  "اختر ملفين أو أكثر. ستتم معالجة الملفات محلياً ولن تُرفع إلى الخادم.": "Choose two or more files. They are processed locally and are not uploaded to the server.",
  "دمج الملفات وتنزيلها": "Merge and Download",
  "جارٍ تحميل المكتبة ومعالجة الملف...": "Loading the library and processing the file...",
  "تقسيم ملف PDF": "Split a PDF File",
  "حدّد نطاقاً أو أكثر، وسيُنشأ ملف مستقل لكل نطاق.": "Select one or more ranges to create a separate file for each range.",
  "ملف PDF": "PDF File",
  "تحويل PDF إلى Word": "Convert PDF to Word",
  "استخراج النصوص وإعداد مستند Word قابل للتحرير.": "Extract text and create an editable Word document.",
  "يدعم ملفات PDF النصية. لا يحافظ على التنسيق المعقد أو الصور والجداول، ولا يتضمن OCR للمستندات الممسوحة.": "Supports text-based PDFs. Complex formatting, images, and tables are not preserved; scanned documents are not OCR-processed.",
  "تحويل إلى Word": "Convert to Word",
  "لا يوجد نص قابل للاستخراج في هذا الملف. قد يكون ممسوحاً ضوئياً أو محمياً.": "No extractable text was found. The file may be scanned or protected.",
  "تعذر تحويل ملف PDF إلى Word. تأكد من سلامة الملف وحاول مجدداً.": "Could not convert the PDF to Word. Check that the file is valid and try again.",
  "تم تحويل PDF وتنزيل مستند Word.": "The PDF was converted and the Word document was downloaded.",
  "الكتابة على PDF": "Write on PDF",
  "أضف نصاً إلى صفحة محددة وعاين موضعه قبل التنزيل.": "Add text to a selected page and preview its position before downloading.",
  "معاينة صفحة PDF": "PDF page preview",
  "اختر ملف PDF لمعاينة الصفحة.": "Choose a PDF file to preview a page.",
  "رقم الصفحة": "Page number",
  "من اليسار (%)": "From left (%)",
  "من الأعلى (%)": "From top (%)",
  "حجم الخط (pt)": "Font size (pt)",
  "لون الكتابة": "Text color",
  "النص": "Text",
  "اكتب النص المراد إضافته": "Enter the text to add",
  "انقر على المعاينة لتحديد الموضع. سيُضاف النص كطبقة مرئية؛ وقد يكون النص المضاف صورة غير قابلة للتحديد أو التحرير.": "Click the preview to set the position. Text is added as a visible overlay and may be an image that cannot be selected or edited.",
  "إضافة الكتابة وتنزيل PDF": "Add Text and Download PDF",
  "تعذر تحميل ملف PDF للمعاينة. تحقق من سلامة الملف.": "Could not load the PDF preview. Check that the file is valid.",
  "اختر رقم صفحة صحيحاً ضمن عدد صفحات الملف.": "Choose a valid page number within the document.",
  "النص يتجاوز حدود الصفحة، غيّر موضعه أو حجم الخط.": "The text extends beyond the page. Change its position or font size.",
  "تعذر إضافة النص إلى ملف PDF. تحقق من الملف والموضع وحاول مجدداً.": "Could not add text to the PDF. Check the file and position, then try again.",
  "تمت إضافة النص وتنزيل ملف PDF.": "Text was added and the PDF was downloaded.",
  "جارٍ استخراج النصوص من ملف PDF...": "Extracting text from the PDF...",
  "جارٍ تجهيز ملف Word...": "Preparing the Word document...",
  "جارٍ تحميل مكتبة PDF ومعاينة الصفحة...": "Loading the PDF library and previewing the page...",
  "جارٍ تجهيز ملف PDF للتنزيل...": "Preparing the PDF for download...",
  "تم تحميل {count} صفحة.": "{count} pages loaded.",
  "الملف لا يحتوي على صفحات.": "The file has no pages.",
  "ملفاتك لا تغادر جهازك؛ تُحمّل مكتبة المعالجة من خادم التطبيق.": "Your files stay on your device; the processing library is served by the application.",
  "ملفاتك لا تغادر جهازك؛ تُحمّل مكتبات المعالجة من خادم التطبيق.": "Your files stay on your device; processing libraries are served by the application.",
  "تظهر أرقام الصفحات المتاحة بعد اختيار الملف ومعالجته.": "Available page numbers are shown after selecting and processing the file.",
  "نطاقات الصفحات": "Page Ranges",
  "مثال: 1-3, 5, 8-10": "Example: 1-3, 5, 8-10",
  "اكتب أرقام الصفحات أو النطاقات مفصولة بفواصل.": "Enter page numbers or ranges separated by commas.",
  "تقسيم الملف": "Split File",
  "ملفاتك لا تغادر جهازك؛ تُحمّل مكتبة المعالجة من خادم التطبيق.": "Your files stay on your device; the processing library is served by the application.",
  "تعذر تحميل مكتبة PDF من الخادم. أعد تحميل الصفحة أو تواصل مع المسؤول.": "Could not load the PDF library from the server. Reload the page or contact your administrator.",
  "اختر ملفين PDF على الأقل للدمج.": "Choose at least two PDF files to merge.",
  "تم دمج الملفات وتنزيل ملف PDF الموحد.": "The files were merged and the combined PDF was downloaded.",
  "تعذر دمج الملفات. تأكد من أن كل الملفات صالحة وغير محمية بكلمة مرور.": "Could not merge the files. Make sure each file is valid and not password-protected.",
  "تعذر تقسيم الملف. تأكد من أن الملف صالح وغير محمي بكلمة مرور.": "Could not split the file. Make sure it is valid and not password-protected.",
  "أدخل نطاقات صفحات صحيحة مثل 1-3, 5.": "Enter valid page ranges, such as 1-3, 5.",
  "النطاق من {start} إلى {end} خارج عدد صفحات الملف ({count}).": "The range from {start} to {end} exceeds the number of pages in the file ({count}).",
  "النطاق من {start} إلى {end} غير صالح.": "The range from {start} to {end} is invalid.",
  "تتداخل نطاقات الصفحات المحددة.": "The selected page ranges overlap.",
  "الملف يحتوي على {count} صفحة.": "The file has {count} pages.",
  "الملف يحتوي على {pageCount} صفحة، وتم تجهيز {fileCount} ملفات للتنزيل.": "The file has {pageCount} pages; {fileCount} files are ready to download.",
  "صفحات {pages}": "Pages {pages}",
  "تنزيل PDF للنطاق {pages}": "Download PDF for pages {pages}",
  "تم تجهيز {count} ملفات للتنزيل.": "Prepared {count} files for download.",
  "PDF الفسح فقط": "Clearance PDFs only",
  "PDF وثائق النقل فقط": "Transport document PDFs only",
  "PDF الفسح ووثائق النقل": "Clearance and transport PDFs",
  "تصدير PDF للعمليات المحددة": "Export selected operations as PDF",
  "تظهر الوثائق وطلبات الرحلات المحفوظة في قاعدة بيانات الشركة.": "Documents and trip requests saved in the company database appear here.",
  "اختر عملية واحدة على الأقل لتصدير PDF.": "Select at least one operation to export a PDF.",
  "تم دمج ملفات PDF المحددة وتنزيلها.": "The selected PDFs were merged and downloaded.",
  "جارٍ تجهيز ملف PDF الموحد...": "Preparing the merged PDF...",
  "تكاليف الرحلات": "Trip Expenses",
  "مصروفات التشغيل": "Operating Expenses",
  "سجل موحد لمصروفات السائقين المسجلة على رحلاتهم.": "A unified record of driver expenses reported for their trips.",
  "إجمالي التكاليف المسجلة": "Total Recorded Expenses",
  "ريال سعودي": "Saudi Riyal",
  "عدد المصروفات": "Expense Count",
  "تعديل تكلفة الرحلة": "Edit Trip Expense",
  "مرفقات جديدة (اختياري)": "New Attachments (Optional)",
  "اترك الحقل فارغاً للاحتفاظ بالمرفقات الحالية، أو اختر ملفات لاستبدالها.": "Leave empty to keep the current attachments, or choose files to replace them.",
  "هل تريد حذف تكلفة الرحلة للسائق ": "Delete this trip expense for driver ",
  "تم تحديث تكلفة الرحلة.": "Trip expense updated.",
  "تم حذف تكلفة الرحلة ومرفقاتها.": "Trip expense and its attachments deleted.",
  "لكل السائقين": "All Drivers",
  "سجل مصروفات السائقين": "Driver Expense Records",
  "تُربط كل تكلفة بالرحلة والشاحنة التي أُضيفت عليها.": "Each expense is linked to its trip and truck.",
  "رقم السيارة": "Vehicle Plate",
  "الرحلة / الحاوية": "Trip / Container",
  "التكلفة": "Cost",
  "نوع التكلفة": "Expense Type",
  "المستندات": "Documents",
  "مرفقات التكلفة": "Expense Attachments",
  "مستندات إثبات التكلفة (PDF أو JPG أو PNG)": "Expense supporting documents (PDF, JPG, or PNG)",
  "حتى 4 ملفات، بإجمالي 8 MB (الملف الواحد حتى 5 MB).": "Up to 4 files, 8 MB total (up to 5 MB per file).",
  "تاريخ التسجيل": "Recorded At",
  "سجل تكاليف الرحلات المرتبطة بحسابك.": "Trip expenses linked to your account.",
  "إضافة تكلفة رحلة": "Add Trip Expense",
  "أدخل المصروف المرتبط بإحدى رحلاتك المقبولة.": "Enter an expense for one of your accepted trips.",
  "الرحلة المرتبطة": "Associated Trip",
  "بنزين": "Fuel",
  "قيمة المبلغ (ريال)": "Amount (SAR)",
  "اختر الرحلة": "Select a trip",
  "الملاحظات": "Notes",
  "تفاصيل إضافية عن التكلفة (اختياري)": "Additional expense details (optional)",
  "تظهر الرحلات بعد قبولها.": "Trips are available after you accept them.",
  "حفظ التكلفة": "Save Expense",
  "مصروفاتي المسجلة": "My Recorded Expenses",
  "لا توجد تكاليف مسجلة.": "No expenses recorded.",
  "رفع تذكرة موعد فسح PDF": "Upload Fasah Appointment PDF",
  "استخراج تفاصيل الحجز والمركبة والسائق والدخول والخروج محلياً، ثم مراجعتها قبل الحفظ.": "Extract booking, vehicle, driver, entry, and exit details locally, then review them before saving.",
  "ملف PDF الخاص بفسح": "Fasah PDF file",
  "ملف PDF نصي حتى 5 MB. الملفات الممسوحة ضوئياً غير مدعومة حالياً.": "Text-based PDF up to 5 MB. Scanned PDFs are not supported yet.",
  "استخراج البيانات": "Extract Data",
  "تفاصيل الحجز": "Booking Details",
  "رقم تذكرة المشغل": "Operator Ticket Number",
  "المنطقة / البوابة": "Zone / Gate",
  "اسم مشغل الميناء": "Port Contractor Name",
  "رقم مشغل الميناء": "Port Contractor ID",
  "تاريخ الموعد": "Appointment Date",
  "وقت الموعد": "Appointment Time",
  "تفاصيل المركبة": "Vehicle Details",
  "نوع لوحة المركبة": "Vehicle Plate Type",
  "اللون": "Color",
  "رقم تتبع المركبة": "Vehicle Reference ID",
  "الرقم التسلسلي للمركبة": "Vehicle Serial ID",
  "طراز المركبة": "Vehicle Model",
  "تفاصيل السائق": "Driver Details",
  "رقم جوال السائق": "Driver Mobile Number",
  "رقم رخصة السائق": "Driver License Number",
  "معلومات الدخول": "Entry Information",
  "الموقع داخل الميناء": "Location Within Port",
  "رقم البوليصة": "BL Number",
  "نوع البضاعة / الغرض": "Cargo Type / Purpose",
  "معلومات الخروج": "Exit Information",
  "الرقم المرجعي": "Reference Number",
  "الميناء / الموعد": "Port / Appointment",
  "المركبة": "Vehicle",
  "السائق / الجوال": "Driver / Mobile",
  "بيانات الخروج": "Exit Details",
  "البوليصة / البضاعة": "BL / Cargo",
  "الملف الأصلي": "Original File",
  "ملف PDF الأصلي": "Original PDF",
  "موعد فسح": "Fasah Appointment",
  "موعد محفوظ": "Appointment Saved",
  "حفظ تعديلات الموعد": "Save Appointment Changes",
  "اترك ملف PDF فارغاً للاحتفاظ بالملف الحالي، أو ارفع ملفاً جديداً لاستبداله.": "Leave the PDF empty to keep the current file, or upload a new one to replace it.",
  "هل تريد حذف موعد الفسح ": "Delete Fasah appointment ",
  "؟ لا يمكن التراجع عن هذا الإجراء.": ". This action cannot be undone.",
  "تم تحديث موعد فسح.": "Fasah appointment updated.",
  "تم حذف موعد فسح وملف PDF المرتبط به.": "Fasah appointment and its associated PDF deleted.",
  "الإجراءات": "Actions",
  "تصدير الفسح إلى Excel": "Export clearances to Excel",
  "كشف الرحلات وتفاصيل تكاليف فواتير الفسح وإعادة الفارغ.": "Detailed trips and clearance and empty-return invoice costs statement.",
  "إضافة بيانات الفسح": "Add clearance data",
  "تعديل بيانات الفسح": "Edit clearance data",
  "حفظ تعديلات الفسح": "Save clearance changes",
  "تم تحديث بيانات الفسح.": "Clearance data updated.",
  "تم تصدير بيانات الفسح إلى Excel.": "Clearance data exported to Excel.",
  "لا يمكن تعديل بيانات فسح مرتبطة برحلة.": "Clearance records linked to trips cannot be edited.",
  "الرقم المرجعي للحجز": "Booking Reference Number",
  "رقم لوحة المركبة": "Vehicle Plate Number",
  "رقم البيان": "Declaration Number",
  "جوال السائق": "Driver Phone",
  "اختر المقاس": "Select size",
  "اختر النوع": "Select type",
  "اختر حالة الفسح": "Select clearance status",
  "استخدام بيانات الموعد للرحلة": "Use Appointment for Trip",
  "رقم جوال التذكرة لا يطابق سائقاً نشطاً واحداً مسجلاً في النظام.": "The ticket phone does not match exactly one active driver registered in the system.",
  "رقم الجوال في موعد الفسح لا يطابق سائقاً نشطاً واحداً مسجلاً في النظام.": "The appointment phone does not match exactly one active driver registered in the system.",
  "هذا السائق لا يملك حساباً مفعّلاً. يمكن إسناد الرحلة له، لكنه لن يستطيع الدخول إلى بوابة السائق أو قبول الرحلة إلكترونياً حتى يُنشأ له حساب.": "This driver does not have an active account. The trip can be assigned, but they will not be able to sign in to the driver portal or accept it electronically until an account is created.",
  "تم مطابقة السائق، لكن لا توجد شاحنة متاحة مرتبطة به.": "The driver matched, but no available truck is assigned to them.",
  "تم اختيار السائق تلقائياً بناءً على رقم الجوال في موعد الفسح.": "The driver was selected automatically using the phone number on the Fasah appointment.",
  "لم يُعثر على موعد فسح مطابق للبيان والحاوية. اختر السائق يدوياً.": "No Fasah appointment matched this declaration and container. Select the driver manually.",
  "موعد الفسح المطابق لا يحتوي على رقم جوال السائق. اختر السائق يدوياً.": "The matching Fasah appointment has no driver phone number. Select the driver manually.",
  "الحاوية مرتبطة ببيان جمركي مختلف عن بيانات الموعد.": "This container is linked to a different customs declaration than the appointment.",
  "الحاوية مسجلة لكن حالة الفسح ليست مفسوحة، لذلك لا يمكن إصدار طلب رحلة.": "The container is registered but not cleared, so a trip request cannot be issued.",
  "تعذر العثور على موعد فسح محفوظ.": "Could not find a saved Fasah appointment.",
  "لا تتضمن التذكرة رقم بيان وحاوية صالحين.": "The ticket does not contain a valid declaration and container number.",
  "تم تسجيل بيانات الحاوية من التذكرة والانتقال إلى إصدار الرحلة.": "Container details were recorded from the ticket and the trip form is ready.",
  "تم حفظ موعد فسح مع ملف PDF، وتم تعبئة نموذج الفسح تلقائياً.": "The Fasah appointment and PDF were saved, and the clearance form was filled automatically.",
  "تم مطابقة رقم الجوال مع السائق المسجل.": "The phone number matched the registered driver.",
  "تم ملء البيان والحاوية واسم الميناء وتاريخ الموعد من PDF. المقاس افتراضياً 40 قدم؛ أدخل نوع الحاوية وراجع التاريخ وفق إثبات الفسح الرسمي.": "Declaration, container, port name, and appointment date were filled from the PDF. Size defaults to 40 feet; enter the container type and verify the date against official clearance proof.",
  "تاريخ الفسح (من تاريخ الموعد في PDF)": "Clearance date (from the PDF appointment date)",
  "جلب أحدث بيانات مستخرجة من PDF": "Load latest data extracted from PDF",
  "سيتم استخدام أحدث تذكرة تم استخراج بياناتها.": "The most recently extracted PDF ticket will be used.",
  "لا توجد بيانات PDF محفوظة. ارفع تذكرة فسح واستخرج بياناتها أولاً.": "No PDF data is saved. Upload and extract a Fasah ticket first.",
  "أحدث تذكرة PDF لا تحتوي رقم البيان أو رقم الحاوية.": "The latest PDF ticket does not contain a declaration or container number.",
  "تم جلب بيانات الفسح من أحدث PDF مستخرج.": "Clearance data was loaded from the latest extracted PDF.",
  "تم جلب البيانات المتاحة من أحدث PDF مستخرج. أكمل رقم البيان أو الحاوية الناقص يدوياً.": "Available data was loaded from the latest extracted PDF. Enter the missing declaration or container number manually.",
  "أؤكد أن حالة الفسح وتاريخه مطابقان لإثبات فسح رسمي، وليس لتذكرة موعد فقط.": "I confirm the clearance status and date match official clearance proof, not just an appointment ticket.",
  "أكد حالة الفسح وتاريخه من مستند رسمي قبل الحفظ.": "Confirm the clearance status and date using official documentation before saving.",
  "تم إصدار وثيقة لهذا البيان.": "A document has already been issued for this declaration.",
  "أدخل تاريخ الفسح للحاوية المفسوحة.": "Enter the clearance date for a cleared container.",
  "لا يمكن استخدام بيانات الموعد لإصدار رحلة قبل تأكيد حالة الفسح.": "Appointment details cannot be used to create a trip until clearance is confirmed.",
  "تم حفظ بيانات الحاوية من الموعد، ومطابقة جوال السائق.": "Container details were saved from the appointment, and the driver's phone was matched.",
  "بوليصة الدخول": "Entry BL Number",
  "بيان الدخول": "Entry Declaration Number",
  "حاوية الدخول": "Entry Container Number",
  "بضاعة الدخول / الغرض": "Entry Cargo / Purpose",
  "الرقم التسلسلي للدخول": "Entry Serial Number",
  "موقع الدخول داخل الميناء": "Entry Location Within Port",
  "بوليصة الخروج": "Exit BL Number",
  "بيان الخروج": "Exit Declaration Number",
  "حاوية الخروج": "Exit Container Number",
  "بضاعة الخروج / الغرض": "Exit Cargo / Purpose",
  "الرقم التسلسلي للخروج": "Exit Serial Number",
  "موقع الخروج داخل الميناء": "Exit Location Within Port",
  "اختر ملف PDF صحيحاً.": "Choose a valid PDF file.",
  "ارفع ملف PDF لتذكرة الموعد.": "Upload the appointment PDF.",
  "ابحث في السجلات أو ارفع تذكرة موعد فسح PDF لاستخراج بياناتها.": "Search records or upload a Fasah appointment PDF to extract its details.",
  "البحث يشمل بيانات الفسح المسجلة ومواعيد PDF المحفوظة.": "Search includes recorded clearances and saved PDF appointments.",
  "ابحث عن بيان أو موعد فسح مسجل.": "Search for a saved clearance or Fasah appointment.",
  "رقم مرجع الحجز مسجل مسبقاً.": "This booking reference is already registered.",
  "بيانات الحجز لا تطابق ملف PDF المرفق.": "The booking details do not match the attached PDF.",
  "تعذر قراءة الملف. ارفع تذكرة فسح بصيغة PDF ولا يتجاوز حجمها 5 MB.": "Could not read the file. Upload a Fasah PDF ticket no larger than 5 MB.",
  "الملف ليس تذكرة موعد فسح بالتنسيق المدعوم.": "This PDF is not a supported Fasah appointment ticket.",
  "تعذر استخراج النص من الملف. استخدم PDF نصياً غير ممسوح ضوئياً.": "Could not extract text. Use a text-based PDF, not a scan.",
  "الحد الأقصى لتذكرة الموعد هو 5 صفحات.": "Appointment tickets are limited to 5 pages.",
  "تحقق من الرقم المرجعي والحقول المدخلة.": "Check the booking reference and entered fields.",
  "حفظ الموعد وملف PDF": "Save Appointment and PDF",
  "إلغاء": "Cancel",
  "استعادة": "Restore",
  "إعادة إلى صادرة": "Return to issued",
  "سجل مواعيد فسح المرفوعة": "Uploaded Fasah Appointments",
  "تفاصيل الحجز والمركبة والسائق ومعلومات الدخول والخروج.": "Booking, vehicle, driver, entry, and exit details.",
  "تم استخراج البيانات؛ راجعها ثم احفظ السجل.": "Data extracted. Review it and save the record.",
  "بعض الحقول الأساسية لم تُستخرج. أكملها يدوياً قبل الحفظ.": "Some required fields were not extracted. Complete them before saving.",
  "تم حفظ موعد فسح مع ملف PDF. هذه بيانات التذكرة وليست تأكيداً لحالة الفسح.": "Fasah appointment and PDF saved. Ticket data does not confirm customs clearance status.",
  "لا توجد مواعيد فسح محفوظة.": "No Fasah appointments saved.",
  "لم يُعثر على مواعيد فسح مطابقة.": "No matching Fasah appointments found.",
  "لا توجد رحلات مقبولة لإضافة تكلفة.": "There are no accepted trips to add an expense to.",
  "تم تسجيل التكلفة.": "Expense recorded.",
  "تحقق من مبلغ ونوع المصروف والرحلة.": "Check the expense amount, type, and trip.",
  "لا يمكن إضافة تكلفة لهذه الرحلة.": "An expense cannot be added to this trip.",
  "هذه الخدمة متاحة لحسابات السائقين فقط.": "This feature is only available to driver accounts.",
  "رفع سيارات من Excel": "Import Trucks from Excel",
  "تنزيل نموذج السيارات": "Download Truck Template",
  "رفع سائقين من Excel": "Import Drivers from Excel",
  "تنزيل نموذج السائقين": "Download Driver Template",
  "تحميل نموذج Excel": "Download Excel Template",
  "اختر ملف Excel بصيغة .xlsx.": "Choose an Excel .xlsx file.",
  "حجم ملف Excel يجب ألا يتجاوز 3 MB.": "The Excel file must not exceed 3 MB.",
  "جارٍ استيراد البيانات...": "Importing data...",
  "تم استيراد ": "Imported ",
  " سائقاً بنجاح.": " driver(s) successfully.",
  " سيارة بنجاح.": " truck(s) successfully.",
  "صف ": "Row ",
  "بيانات ناقصة أو غير صحيحة.": "Missing or invalid data.",
  "تكرار بيانات داخل الملف.": "Duplicate data in the file.",
  "مسجل مسبقاً في النظام.": "Already registered in the system.",
  "رقم هوية السائق غير موجود أو غير نشط.": "The driver's national ID was not found or is inactive.",
  "تعذر قراءة ملف Excel. ارفع ملفاً صالحاً بصيغة .xlsx.": "Could not read the Excel file. Upload a valid .xlsx file.",
  "الحد الأقصى 500 صف في ملف Excel.": "The Excel file limit is 500 rows.",
  "الملف لا يحتوي على بيانات للاستيراد.": "The file contains no data to import.",
  "استخدم نموذج Excel الصحيح مع إبقاء صف العناوين كما هو.": "Use the correct Excel template and keep the header row unchanged.",
  "لم يتم استيراد البيانات بسبب وجود صفوف غير صحيحة:": "No data was imported because some rows are invalid:",
  "لم يتم استيراد البيانات بسبب وجود تعارض في الصفوف:": "No data was imported because some rows conflict:",
  "بيانات الصف غير صالحة.": "The row data is invalid.",
  "تم تنزيل نموذج Excel.": "Excel template downloaded.",
  "لا توجد شاحنة متاحة مرتبطة بهذا السائق. عيّن شاحنة متاحة من شاشة الأسطول.": "No available truck is assigned to this driver. Assign an available truck in Fleet.",
  "توجد أكثر من شاحنة متاحة مرتبطة بهذا السائق. اختر الشاحنة يدوياً.": "More than one available truck is assigned to this driver. Select a truck manually.",
  "الشاحنة المحددة لا ترتبط بسائق نشط. حدّث تعيين السائق من شاشة الأسطول.": "The selected truck is not assigned to an active driver. Update its driver assignment in Fleet.",
  "متابعة الأسطول": "Fleet Tracking",
  "تابع الرحلات بعد قبول السائق وتحديث مراحلها. لا تعرض هذه الشاشة موقع GPS مباشراً.": "Track trips after the driver accepts them and records stage updates. This screen does not show live GPS location.",
  "تحديث الآن": "Refresh now",
  "اختر الميناء": "Select a port",
  "ميناء الملك عبدالله": "King Abdullah Port",
  "الدمام": "Dammam",
  "بعد قبول السائق": "After driver acceptance",
  "تمت إعادة الفارغ": "Empty container returned",
  "آخر تحديث للبيانات": "Last Data Refresh",
  "تحديث تلقائي كل 30 ثانية عند فتح الشاشة": "Auto-refresh every 30 seconds while this screen is open",
  "عرض الرحلات": "Show Trips",
  "كل الرحلات المقبولة": "All accepted trips",
  "ابحث عن سائق أو شاحنة أو حاوية": "Search by driver, truck, or container",
  "لا توجد رحلات مقبولة تطابق البحث أو الفلتر.": "No accepted trips match this search or filter.",
  "المرحلة الحالية": "Current Stage",
  "آخر تحديث": "Last update",
  "قُبل الطلب في": "Request accepted",
  "البيان:": "Declaration:",
  "الحاوية:": "Container:",
  "المسار": "Route",
  "تم تحديث تتبع الرحلات.": "Trip tracking refreshed.",
  "أرشيف الوثائق": "Document Archive",
  "تحديد كل عمليات النقل الظاهرة": "Select all visible transport operations",
  "أرشيف الوثائق ومواعيد إعادة الفارغ": "Document and Empty Return Archive",
  "ابحث عن وثائق النقل وفواتير ومواعيد إعادة الفارغ حسب الشركة أو المرجع أو الحاوية.": "Search transport documents and empty return invoices or appointments by company, reference, or container.",
  "تظهر وثائق النقل ومواعيد وفواتير إعادة الفارغ المرتبطة بالشركة. تُستخدم تواريخ الموعد لهذا السجل، وتواريخ الفسح للوثائق فقط.": "Transport documents and company-linked empty return records appear here. Appointment dates apply to these records; clearance dates apply to documents only.",
  "تُطبق فلاتر الشركة والتاريخ والميناء؛ تواريخ الفسح وحالة العودة تخص الرحلات فقط.": "Company, date, and port filters apply; clearance dates and return status are for trips only.",
  "مواعيد وفواتير إعادة الفارغ": "Empty Return Appointments and Invoices",
  "موعد إعادة فارغ": "Empty Return Appointment",
  "موعد": "Appointment",
  "سجل": "Record",
  "مفوترة:": "Invoiced:",
  "مرتبطة:": "Linked:",
  "تاريخ الموعد:": "Appointment date:",
  "مرجع الموعد:": "Appointment reference:",
  "الشركة:": "Company:",
  "السائق:": "Driver:",
  "الرحلة:": "Trip:",
  "لا توجد مواعيد وفواتير إعادة فارغ مطابقة للفلاتر.": "No empty return appointments or invoices match these filters.",
  "تاريخ الموعد": "Appointment date",
  "الشركة المرتبطة": "Linked company",
  "مرجع الموعد": "Appointment reference",
  "رقم الفاتورة": "Invoice number",
  "حاوية الموعد": "Appointment container",
  "حاوية الفاتورة": "Invoice container",
  "السائق والجوال": "Driver and mobile",
  "الميناء / البوابة": "Port / gate",
  "إجمالي فاتورة المورد": "Supplier invoice total",
  "الرحلة / حالة الفوترة": "Trip / billing status",
  "لا توجد سجلات مطابقة": "No matching records",
  "لا توجد رحلات مطابقة للفلاتر": "No trips match these filters",
  "تقرير رحلات الشركات": "Company Trips Report",
  "مرفقات الرحلة (PDF)": "Trip Attachments (PDF)",
  "لا توجد مرفقات PDF لهذه الرحلة.": "No PDF attachments for this trip.",
  "روابط ملفات PDF المرتبطة بكل رحلة.": "Links to PDF files associated with each trip.",
  "الأرشيف فارغ": "The archive is empty",
  "جرّب البحث برقم مختلف.": "Try searching for a different number.",
  "ستظهر الوثائق ومواعيد إعادة الفارغ هنا بعد حفظها.": "Documents and empty return appointments will appear here after they are saved.",
  "سجل العمليات": "Operation Log",
  "حسابات المستخدمين": "User Accounts",
  "الإعداد الأول": "Initial Setup",
  "إنشاء حساب الأدمن": "Create Administrator Account",
  "أنشئ حساب المدير الأول لإدارة النظام وإضافة حسابات السائقين.": "Create the first administrator account to manage the system and add driver accounts.",
  "الدخول إلى النظام": "Sign in",
  "مرحباً بعودتك": "Welcome back",
  "سجّل الدخول للمتابعة إلى الواجهة المناسبة لحسابك.": "Sign in to continue to the workspace for your account.",
  "اسم المستخدم": "Username",
  "كلمة المرور": "Password",
  "تأكيد كلمة المرور": "Confirm password",
  "اسم مستخدم فريد": "Unique username",
  "١٢ حرفاً على الأقل": "At least 12 characters",
  "أعد كتابة كلمة المرور": "Re-enter your password",
  "تسجيل الدخول": "Sign in",
  "تسجيل الخروج": "Sign out",
  "خروج": "Sign out",
  "نسخة تجريبية محلية؛ الحسابات لا تُشارك بين الأجهزة.": "Local demo; accounts are not shared between devices.",
  "وضع العرض التجريبي": "Demo mode",
  "البيانات محفوظة محلياً على هذا الجهاز.": "Data is stored locally on this device.",
  "فسح": "Fasah",
  "بيان": "Bayan",
  "نقل": "Naql",
  "تجريبي": "Demo",
  "تجريبية": "Demo",
  "حالة الربط التجريبي": "Demo integration status",
  "فسح ونقل وبيان": "Fasah, Naql & Bayan",
  "نظرة عامة": "Overview",
  "أهلاً بك، مدير النظام": "Welcome, Administrator",
  "إليك ملخص حركة الأسطول والعمليات لهذا اليوم.": "Here is today's fleet and operations summary.",
  "عملية نقل جديدة": "New Transport",
  "إجمالي الأسطول النشط": "Active Fleet",
  "نشط": "Active",
  "شاحنة مسجلة": "Registered trucks",
  "وثائق النقل المصدرة": "Transport Documents Issued",
  "وثائق النقل المسجلة": "Recorded Transport Documents",
  "إجمالي الأرشيف": "Archive total",
  "وثيقة": "document",
  "حاويات مفسوحة اليوم": "Containers Cleared Today",
  "مفسوحة": "Cleared",
  "حسب بيانات العرض": "Based on demo data",
  "حسب بيانات الفسح المسجلة": "Based on recorded clearance details",
  "شاحنات في الموانئ": "Trucks at Ports",
  "قيد التشغيل": "In operation",
  "شاحنة": "truck",
  "آخر العمليات": "Recent Operations",
  "أحدث وثائق النقل المسجلة في النظام": "Latest transport documents recorded in the system",
  "عرض الأرشيف": "View Archive",
  "رقم الوثيقة": "Document Number",
  "الحاوية": "Container",
  "العميل": "Customer",
  "الميناء": "Port",
  "الحالة": "Status",
  "إجراءات": "Actions",
  "صادرة": "Issued",
  "عرض / طباعة الوثيقة": "View / Print Document",
  "عرض في الأرشيف": "View in Archive",
  "لا توجد عمليات بعد. ابدأ بالاستعلام عن بيان.": "No operations yet. Start by looking up a clearance.",
  "حالة الربط": "Integration Status",
  "حالة الخدمات التجريبية": "Demo service status",
  "مباشر": "Live",
  "منصة فسح": "Fasah Platform",
  "الاستعلام عن بيانات الفسح": "Look up clearance information",
  "منصة بيان": "Bayan Platform",
  "إصدار وثائق النقل": "Issue transport documents",
  "منصة نقل": "Naql Platform",
  "خدمة محاكاة محلية": "Local simulation service",
  "متصل تجريبياً": "Connected (Demo)",
  "بانتظار الربط": "Awaiting integration",
  "لن تُعرض الخدمة على أنها متصلة حتى ينجح فحص الاتصال الرسمي.": "A service will not be marked connected until its official connection test succeeds.",
  "الوصول السريع": "Quick Access",
  "ابدأ عملية أو راجع بياناتك بسرعة": "Start a process or review your data",
  "ابحث برقم البيان أو الحاوية": "Search by declaration or container number",
  "إنشاء وثيقة نقل جديدة": "Create a new transport document",
  "التقارير": "Reports",
  "تصفية وتصدير العمليات": "Filter and export operations",
  "السجلات الجمركية": "Customs Records",
  "بيانات الفسح": "Clearance Records",
  "ابحث في السجلات وأدخل بيانات الفسح يدوياً.": "Search records and enter clearance details manually.",
  "إدخال بيان يدوياً": "Enter Clearance Manually",
  "نوع الحاوية": "Container Type",
  "مدينة الميناء": "Port City",
  "اسم الميناء": "Port Name",
  "معلق": "On Hold",
  "حفظ بيانات الفسح": "Save Clearance Details",
  "هذه بيانات مدخلة يدوياً ولا يتم التحقق منها لدى منصة فسح.": "These details are entered manually and are not verified with Fasah.",
  "البحث يعرض السجلات المحفوظة يدوياً في قاعدة بيانات الشركة.": "Search shows records entered manually in the company database.",
  "إدخال يدوي": "Manual Entry",
  "بحث": "Search",
  "إنشاء طلب رحلة": "Create Trip Request",
  "ابحث عن بيان مسجل يدوياً أو أدخل بياناته.": "Search manually recorded clearances or enter new details.",
  "جارٍ البحث في سجلات الفسح المحفوظة…": "Searching saved clearance records…",
  "البيانات مدخلة يدوياً وغير متحققة من منصة فسح": "Manually entered; not verified by Fasah",
  "بيانات النقل": "Transport Details",
  "تسجيل وثيقة ورحلة": "Record Document and Trip",
  "سجّل الرحلة ورقم وثيقة النقل الصادر خارجياً إن توفر.": "Record the trip and an externally issued transport document number if available.",
  "اختر بياناً مفسوحاً مدخلاً يدوياً": "Select a manually entered cleared declaration",
  "اختر بياناً مفسوحاً غير مرتبط برحلة": "Select a cleared declaration without a trip",
  "لا توجد بيانات فسح مفسوحة متاحة": "No unused cleared declarations available",
  "حفظ وإرسال إلى السائق": "Save and Send to Driver",
  "حفظ الرحلة فقط دون إرسال الطلب للسائق": "Save the Trip Without Sending the Request to the Driver",
  "تم حفظ الرحلة وإرسال الطلب للسائق.": "The trip was saved and the request was sent to the driver.",
  "تم حفظ الرحلة فقط دون إرسال الطلب للسائق.": "The trip was saved without sending the request to the driver.",
  "تم حفظ الرحلة وإرسال الطلب للسائق؛ مرجع الوثيقة مدخل يدوياً ولم يصدره النظام.": "The trip was saved and the request sent to the driver; the document reference was entered manually and was not issued by this system.",
  "تم حفظ الرحلة فقط دون إرسال الطلب للسائق؛ مرجع الوثيقة مدخل يدوياً ولم يصدره النظام.": "The trip was saved without sending the request to the driver; the document reference was entered manually and was not issued by this system.",
  "مرجع وثيقة النقل": "Transport Document Reference",
  "اختياري — يُستخرج الرقم والتاريخ تلقائياً من PDF المرفق ويمكن تعديله": "Optional — the number and date are extracted automatically from the attached PDF and can be edited",
  "رقم وثيقة النقل": "Transport Document Number",
  "تاريخ الوثيقة": "Document Date",
  "المرجع المستخرج أو المدخل يُحفظ ولا يعني أن النظام أصدر الوثيقة أو تحقق منها.": "The extracted or entered reference is saved; this system did not issue or verify the document.",
  "جارٍ قراءة مستند النقل واستخراج المرجع...": "Reading the transport document and extracting its reference...",
  "تم استخراج رقم الوثيقة وتاريخها من PDF. راجعهما قبل الحفظ.": "The document number and date were extracted from the PDF. Review them before saving.",
  "تم استخراج جزء من مرجع الوثيقة. أكمل الخانة الناقصة يدوياً.": "Part of the document reference was extracted. Fill in the missing field manually.",
  "لم يتم العثور على رقم الوثيقة أو تاريخها في ملفات PDF. أدخلهما يدوياً.": "No document number or date was found in the PDFs. Enter them manually.",
  "انتظر انتهاء قراءة PDF قبل حفظ الرحلة.": "Wait for the PDF to finish processing before saving the trip.",
  "حفظ الرحلة": "Save Trip",
  "قبل حفظ الرحلة": "Before Saving the Trip",
  "تأكد من أن حالة الفسح المدخلة «مفسوح».": "Make sure the manually entered clearance status is “Cleared”.",
  "إدخال رقم الوثيقة يدوي ولا يثبت صحته؛ لا يتم حالياً إصدار أو تنزيل PDF حكومي من النظام.": "Entering a document number manually does not verify it; government documents cannot currently be issued or downloaded here.",
  "مدخل يدوياً": "Manually Entered",
  "بيانات وثيقة مدخلة يدوياً": "Document details entered manually",
  "تم حفظ بيانات الفسح اليدوية. لم يتم التحقق منها لدى منصة فسح.": "Manual clearance details saved. They were not verified with Fasah.",
  "تم حفظ الرحلة ومرجع وثيقة النقل؛ لم يصدر النظام الوثيقة.": "Trip and transport document reference saved; this system did not issue the document.",
  "تم إنشاء طلب الرحلة بدون رقم وثيقة.": "Trip request created without a document number.",
  "رقم البيان أو الحاوية مسجل مسبقاً.": "This declaration or container is already registered.",
  "بيانات الحاوية المسجلة لا تطابق المقاس أو النوع المدخل.": "The registered container size or type does not match the entered details.",
  "أدخل تاريخ الفسح للحاوية المفسوحة.": "Enter the clearance date for a cleared container.",
  "أدخل رقم الوثيقة وتاريخها معاً أو اتركهما فارغين.": "Enter both the document number and date, or leave both blank.",
  "هذه الوثيقة مسجلة يدوياً ولا توجد لها نسخة PDF مرفقة.": "This document was entered manually and has no attached PDF.",
  "تحقق من الملفات المرفقة وصيغها.": "Check the attached files and their formats.",
  "حجم الملف الواحد لا يتجاوز 5 MB وإجمالي الملفات لا يتجاوز 8 MB.": "Each file must be 5 MB or smaller, and all files must total 8 MB or less.",
  "لا تملك صلاحية تنزيل هذا المرفق.": "You are not allowed to download this attachment.",
  "حجم الطلب أكبر من الحد المسموح. قلّل حجم المرفقات.": "The request exceeds the maximum size. Reduce the attachment size.",
  "تعذر قراءة بيانات الطلب.": "The request data could not be read.",
  "مستندات الفسح (PDF أو JPG أو PNG)": "Clearance Documents (PDF, JPG, or PNG)",
  "رفع فاتورة الفسح (PDF أو JPG أو PNG)": "Upload Clearance Invoice (PDF, JPG, or PNG)",
  "فاتورة الفسح تُضاف كبند مستقل في فاتورة العميل وتُحفظ في الأرشيف.": "The clearance invoice is added as a separate line on the customer invoice and saved in the archive.",
  "فاتورة الفسح": "Clearance Invoice",
  "تكلفة فاتورة الفسح": "Clearance Invoice Cost",
  "الأجرة وتكلفة الفسح (ريال)": "Freight and Clearance Cost (SAR)",
  "رقم فاتورة إعادة الفارغ": "Empty Return Invoice Number",
  "تكلفة فاتورة إعادة الفارغ قبل الضريبة (ريال)": "Empty Return Invoice Cost Before VAT (SAR)",
  "تكلفة فاتورة إعادة الفارغ": "Empty Return Invoice Cost",
  "فاتورة إعادة الفارغ": "Empty Return Invoice",
  "حتى 4 مستندات بالإضافة إلى فاتورة الفسح، وبإجمالي 8 MB (الملف الواحد حتى 5 MB).": "Up to 4 clearance documents plus the clearance invoice, 8 MB combined (up to 5 MB per file).",
  "مستندات وثيقة النقل (PDF أو JPG أو PNG)": "Transport Document Files (PDF, JPG, or PNG)",
  "حتى 4 ملفات، بإجمالي 8 MB (الملف الواحد حتى 5 MB).": "Up to 4 files, 8 MB total (up to 5 MB per file).",
  "المرفقات المحفوظة": "Saved Attachments",
  "مرفقات الفسح": "Clearance attachments",
  "مرفقات وثيقة النقل": "Transport document attachments",
  "تنزيل": "Download",
  "اختر 4 ملفات كحد أقصى.": "Choose no more than 4 files.",
  "يمكن رفع 4 مستندات فسح وفاتورة فسح واحدة كحد أقصى.": "You can upload up to 4 clearance documents and one clearance invoice.",
  "حجم الملف الواحد لا يتجاوز 5 MB.": "Each file must be 5 MB or smaller.",
  "إجمالي المرفقات لا يتجاوز 8 MB.": "Attachments must total 8 MB or less.",
  "ارفع ملفات PDF أو JPG أو PNG فقط.": "Upload PDF, JPG, or PNG files only.",
  "خدمات المنصات": "Platform Services",
  "ابحث عن بيانات الحاوية والبيان الجمركي — بيانات تجريبية.": "Search container and customs declaration details — demo data.",
  "خدمة محاكاة فسح": "Fasah simulation service",
  "أدخل رقم البيان الجمركي أو رقم الحاوية": "Enter a customs declaration or container number",
  "بحث عن البيان": "Search Declaration",
  "جرّب:": "Try:",
  "لم يتم العثور على نتائج": "No results found",
  "تحقق من الرقم أو جرّب أحد أرقام البيانات التجريبية.": "Check the number or try one of the demo declaration numbers.",
  "بيان جمركي:": "Customs Declaration:",
  "حاوية": "Container",
  "رقم الحاوية": "Container Number",
  "المقاس والنوع": "Size & Type",
  "رقم الرصاص الملاحي": "Shipping Seal Number",
  "اسم الباخرة": "Vessel Name",
  "تكلفة فاتورة الفسح (ريال سعودي)": "Clearance Invoice Cost (SAR)",
  "تاريخ الفسح": "Clearance Date",
  "تم إصدار وثيقة لهذا البيان": "A document has already been issued for this declaration",
  "تحويل لإصدار وثيقة بيان": "Continue to Bayan Document",
  "بيان ونقل": "Bayan & Naql",
  "أكمل بيانات الرحلة لإصدار الوثيقة وحفظها في الأرشيف.": "Complete the trip details to issue the document and save it to the archive.",
  "وضع الإصدار التجريبي": "Demo issuance mode",
  "بيانات الفسح والحاوية": "Clearance & Container Details",
  "اختر بياناً مفسوحاً لربطه بالرحلة": "Select a cleared declaration to link to the trip",
  "البيان الجمركي": "Customs Declaration",
  "اختر بياناً مفسوحاً": "Select a cleared declaration",
  "تفاصيل الرحلة": "Trip Details",
  "بيانات السائق والعميل والتسليم": "Driver, customer, and delivery details",
  "الشاحنة": "Truck",
  "السائق": "Driver",
  "الشركة المستلمة": "Receiving Company",
  "مثال: شركة العميل": "Example: Customer Company",
  "وجهة التسليم": "Delivery Destination",
  "المدينة أو المستودع": "City or warehouse",
  "موعد إعادة الحاوية الفارغة": "Empty Container Return Due",
  "سيصدر رقم وثيقة رسمي فقط بعد نجاح طلب منصة بيان.": "An official document number is shown only after a successful response from Bayan.",
  "إصدار وثيقة بيان": "Issue Bayan Document",
  "قبل إصدار الوثيقة": "Before Issuing the Document",
  "تأكد من أن حالة الفسح «مفسوح».": "Make sure the clearance status is “Cleared”.",
  "اختر شاحنة متاحة وسائقاً نشطاً.": "Select an available truck and an active driver.",
  "أدخل بيانات العميل ووجهة التسليم بدقة.": "Enter the customer and delivery details accurately.",
  "تنويه": "Notice",
  "هذا نموذج تجريبي. لا يتم إرسال بيانات إلى منصة بيان أو نقل.": "This is a demo form. No data is sent to Bayan or Naql.",
  "إدارة الموارد": "Resource Management",
  "إدارة بيانات الشاحنات والسائقين المسجلة في المتصفح.": "Manage truck and driver records stored in this browser.",
  "إضافة شاحنة": "Add Truck",
  "رقم الأسطول": "Fleet Number",
  "تحديد السيارة ": "Select truck ",
  "تحديد السائق ": "Select driver ",
  "السائق المعيّن للسيارة ": "Driver assigned to truck ",
  "حالة ": "Status ",
  "حذف السيارة ": "Delete truck ",
  "حذف السائق ": "Delete driver ",
  "تعديل السيارة ": "Edit truck ",
  "تعديل السائق ": "Edit driver ",
  "رقم السيارة (حروف وأرقام)": "Vehicle Plate (Letters & Numbers)",
  "الرقم التسلسلي": "Serial Number",
  "رقم الهيكل": "Chassis Number",
  "الموديل": "Model",
  "سنة الصنع / الطراز": "Year / Model",
  "اسم السائق": "Driver Name",
  "حفظ الشاحنة": "Save Truck",
  "السيارات والسائقون": "Trucks & Drivers",
  "سيارة — رقم اللوحة والسائق والحالة": "trucks — plate, driver, and status",
  "تم تحديد": "Selected",
  "حذف المحدد": "Delete Selected",
  "إلغاء التحديد": "Clear Selection",
  "ابحث عن سيارة أو سائق": "Search trucks or drivers",
  "تحديد السيارات الظاهرة": "Select visible trucks",
  "إضافة سائق": "Add Driver",
  "قائمة السائقين المسجلين وحالة نشاطهم.": "Registered drivers and their activity status.",
  "رقم الهوية / الإقامة": "National ID / Residency",
  "رقم الهوية": "ID Number",
  "رقم الجوال": "Mobile Number",
  "رقم جواز السفر": "Passport Number",
  "حفظ السائق": "Save Driver",
  "سائقاً مسجلاً": "registered drivers",
  "تحديد السائقين الظاهرين": "Select visible drivers",
  "الاسم": "Name",
  "الجوال": "Mobile",
  "جواز السفر": "Passport",
  "غير معيّن": "Unassigned",
  "غير نشط": "Inactive",
  "غير نشطة": "Inactive",
  "متاحة": "Available",
  "في رحلة": "On Trip",
  "صيانة": "Maintenance",
  "معلّق": "On Hold",
  "مرفوض": "Rejected",
  "قيد الإجراء": "Pending",
  "مفسوح": "Cleared",
  "لا توجد سيارات مطابقة.": "No matching trucks.",
  "لا يوجد سائقون مطابقون.": "No matching drivers.",
  "المستندات": "Documents",
  "ابحث برقم البيان أو الحاوية أو الوثيقة أو لوحة الشاحنة.": "Search by declaration, container, document, or truck plate number.",
  "ابحث في الأرشيف...": "Search the archive...",
  "تظهر نتائج الوثائق المحفوظة محلياً على هذا الجهاز.": "Documents saved locally on this device appear here.",
  "لا توجد وثائق مطابقة": "No matching documents",
  "الأرشيف فارغ": "The archive is empty",
  "جرّب البحث برقم مختلف.": "Try a different search term.",
  "ستظهر الوثائق هنا بعد إصدارها.": "Documents will appear here after they are issued.",
  "تاريخ الإصدار:": "Issue Date:",
  "وثيقة صادرة": "Issued Document",
  "اللوحة:": "Plate:",
  "العميل:": "Customer:",
  "السائق:": "Driver:",
  "عرض / PDF": "View / PDF",
  "تسجيل الإعادة": "Record Return",
  "تحليل العمليات": "Operations Analysis",
  "تصفية تفاصيل الفسح ووثائق النقل وعودة الحاويات الفارغة.": "Filter clearance details, transport documents, and empty-container returns.",
  "تصدير إلى Excel": "Export to Excel",
  "من تاريخ": "From Date",
  "إلى تاريخ": "To Date",
  "كل الموانئ": "All Ports",
  "الشركة": "Company",
  "اسم الشركة": "Company Name",
  "حالة عودة الفارغ": "Empty Return Status",
  "كل الحالات": "All Statuses",
  "تمت الإعادة": "Returned",
  "تقترب المهلة": "Due Soon",
  "متأخرة": "Overdue",
  "ضمن المهلة": "Within Free Time",
  "مسح الفلاتر": "Clear Filters",
  "سجل العمليات": "Operations Log",
  "تُحدّث النتائج تلقائياً حسب الفلاتر": "Results update automatically based on filters",
  "تاريخ العملية / الفسح": "Operation / Clearance Date",
  "السائق وبياناته": "Driver Details",
  "وثيقة بيان": "Bayan Document",
  "الحاوية والتفاصيل": "Container Details",
  "المسار": "Route",
  "عودة الفارغ / EIR": "Empty Return / EIR",
  "لا توجد نتائج مطابقة": "No matching results",
  "جرّب تغيير الفلاتر أو مسحها.": "Try changing or clearing the filters.",
  "إدارة الصلاحيات": "Access Management",
  "إنشاء حسابات الأدمن والسائقين وإدارة تسجيل الدخول.": "Create administrator and driver accounts and manage sign-in.",
  "إضافة حساب": "Add Account",
  "تعديل حساب": "Edit Account",
  "كلمات المرور تحفظ كتجزئة ولا تظهر في الجدول.": "Passwords are stored as hashes and are not shown in the table.",
  "نوع الحساب": "Account Type",
  "ربط بسجل السائق": "Link to Driver Record",
  "كلمة مرور جديدة (اختياري)": "New Password (Optional)",
  "تأكيد كلمة المرور الجديدة": "Confirm New Password",
  "اتركها فارغة للإبقاء على الحالية": "Leave blank to keep the current password",
  "أعد كتابة كلمة المرور الجديدة": "Re-enter the new password",
  "إنشاء الحساب": "Create Account",
  "حفظ التعديلات": "Save Changes",
  "إلغاء التعديل": "Cancel Editing",
  "استخدم كلمة مرور مختلفة لكل مستخدم. حسابات هذه النسخة محلية على هذا المتصفح.": "Use a different password for each user. Accounts in this version are stored in this browser.",
  "الحسابات المسجلة": "Registered Accounts",
  "حساب": "account",
  "أدمن": "Administrator",
  "السائق المرتبط": "Linked Driver",
  "تاريخ الإنشاء": "Created",
  "لا توجد حسابات مستخدمين.": "No user accounts.",
  "تعديل": "Edit",
  "واجهة تجريبية تعمل محلياً على جهازك": "Demo interface running locally on your device",
  "بوابة السائق": "Driver Portal",
  "مساحة السائق": "Driver Workspace",
  "رحلاتي": "My Trips",
  "الرحلات والوثائق المرتبطة بحسابك فقط.": "Only trips and documents linked to your account.",
  "حساب سائق": "Driver Account",
  "إجمالي الرحلات": "Total Trips",
  "الوثائق المرتبطة بحسابك": "Documents linked to your account",
  "رحلات قيد التنفيذ": "Active Trips",
  "بانتظار إعادة الحاوية": "Awaiting container return",
  "رحلات مكتملة": "Completed Trips",
  "تم تسجيل عودة الفارغ": "Empty container return recorded",
  "الرحلات والوثائق": "Trips & Documents",
  "تواصل مع الإدارة عند وجود اختلاف في بيانات الرحلة.": "Contact the administration if any trip details are incorrect.",
  "الميناء والوجهة": "Port & Destination",
  "موعد إعادة الفارغ": "Empty Return Due",
  "هذه واجهة تجريبية محلية، ولا ترسل تحديثات إلى منصة حكومية أو خادم مركزي.": "This is a local demo interface; it does not send updates to a government platform or central server.",
  "لا توجد رحلات مرتبطة بحسابك حالياً.": "No trips are currently linked to your account.",
  "مكتملة": "Completed",
  "من:": "From:",
  "إلى:": "To:",
  "العملية:": "Operation:",
  "الفسح:": "Clearance:",
  "إيصال EIR:": "EIR Receipt:",
  "المهلة المجانية:": "Free Time Ends:",
  "رقم الأسطول:": "Fleet No.:",
  "الرصاص:": "Seal:",
  "البيان:": "Declaration:",
  "رقم وثيقة بيان": "Bayan Document Number",
  "حالة الوثيقة": "Document Status",
  "رقم لوحة الشاحنة": "Truck Plate Number",
  "المقاس": "Size",
  "النوع": "Type",
  "رقم البيان الجمركي": "Customs Declaration Number",
  "من - الميناء": "From - Port",
  "إلى - الوجهة": "To - Destination",
  "تاريخ الاستحقاق لإعادة الفارغ": "Empty Return Due Date",
  "تاريخ إعادة الفارغ الفعلي": "Actual Empty Return Date",
  "رقم إيصال EIR": "EIR Receipt Number",
  "نهاية فترة السماح المجانية": "Free Time Expiration",
  "تقرير العمليات": "Operations Report",
  "تاريخ العملية": "Operation Date",
  "وثيقة نقل حاوية": "Container Transport Document",
  "نسخة تجريبية — غير صادرة من منصة حكومية": "Demo copy — not issued by a government platform",
  "بيانات الوثيقة والبيان الجمركي": "Document & Customs Declaration Details",
  "تاريخ الإصدار": "Issue Date",
  "بيانات الرحلة": "Trip Details",
  "الشاحنة / رقم الأسطول": "Truck / Fleet Number",
  "وثيقة للعرض والطباعة فقط. تم إنشاؤها من نموذج محلي ولا تمثل وثيقة رسمية أو تكاملاً فعلياً مع منصة بيان.": "For viewing and printing only. Generated locally; this is not an official document or a live integration with Bayan.",
  "تاريخ الطباعة:": "Print Date:",
  "تقرير-النقل-": "transport-report-",
  "مقاس والنوع": "Size & Type",
  "20 قدم": "20 ft",
  "40 قدم": "40 ft",
  "جافة": "Dry",
  "مبردة": "Refrigerated",
  "سقف مفتوح": "Open Top",
  "مسطحة": "Flat Rack",
  "صهريج": "Tank",
  "أخرى": "Other",
  "ميناء جدة الإسلامي": "Jeddah Islamic Port",
  "ميناء الملك عبدالعزيز بالدمام": "King Abdulaziz Port, Dammam",
  "ميناء الجبيل التجاري": "Jubail Commercial Port",
  "ميناء ينبع التجاري": "Yanbu Commercial Port",
  "الرياض إكسبريس": "Riyadh Express",
  "جدة ستار": "Jeddah Star",
  "الخليج الأزرق": "Blue Gulf",
  "ينبع مارين": "Yanbu Marine",
  "الملك فهد": "King Fahd",
  "جدة إكسبريس": "Jeddah Express",
  "شركة آفاق للتجارة": "Afaq Trading Company",
  "مؤسسة مدار الإمداد": "Madar Supply Establishment",
  "شركة روافد الصناعة": "Rawafid Industrial Company",
  "مستودع الرياض — السلي": "Riyadh Warehouse — Al Sulay",
  "مستودع الدمام — الصناعية الثانية": "Dammam Warehouse — 2nd Industrial City",
  "مستودع الجبيل": "Jubail Warehouse",
  "سائق تجريبي": "Demo Driver",
  "هوية تجريبية": "Demo ID",
  "جواز تجريبي": "Demo Passport",
  "تأخرت": "Overdue",
  "تمت الإعادة ": "Returned ",
  "متأخرة · الاستحقاق": "Overdue · Due",
  "تقترب المهلة ·": "Due soon ·",
  "ضمن المهلة ·": "Within free time ·",
  "تعذر العثور على نتائج": "No results found",
  "غير معروفة": "Unknown",
  "يوجد إصدار سابق لهذا البيان.": "A document was previously issued for this declaration.",
  " · صدر": " · Issued",
  "(غير نشط)": "(Inactive)",
  "تم تحديد ": "Selected ",
  " سيارة — رقم اللوحة والسائق والحالة": " trucks — plate, driver, and status",
  " · ": " · ",
  "اسم المستخدم يجب أن يتكون من ٣ أحرف على الأقل.": "Username must be at least 3 characters.",
  "اسم المستخدم مستخدم بالفعل.": "This username is already in use.",
  "كلمة المرور يجب ألا تقل عن ١٢ حرفاً.": "Password must be at least 12 characters.",
  "كلمتا المرور غير متطابقتين.": "Passwords do not match.",
  "اسم المستخدم أو كلمة المرور غير صحيحة.": "Incorrect username or password.",
  "حساب السائق غير نشط. يرجى التواصل مع الإدارة.": "This driver account is inactive. Please contact the administration.",
  "تعذر التحقق من كلمة المرور في هذا المتصفح.": "Could not verify the password in this browser.",
  "تعذر إنشاء الحساب في هذا المتصفح. افتح التطبيق عبر HTTPS أو localhost ثم أعد المحاولة.": "Could not create the account in this browser. Open the app over HTTPS or localhost and try again.",
  "تعذر حفظ البيانات محلياً. قد يكون التخزين غير متاح في هذا المتصفح.": "Could not save data locally. Storage may be unavailable in this browser.",
  "تعذر إنشاء الحساب في هذا المتصفح.": "Could not create the account in this browser.",
  "تعذر العثور على الحساب المطلوب.": "The requested account could not be found.",
  "لم يعد الحساب المحدد متاحاً للتعديل.": "The selected account is no longer available for editing.",
  "اختر سجلاً نشطاً لسائق لا يملك حساباً بعد.": "Select an active driver record that does not already have an account.",
  "لدى هذا السائق حساب مستخدم بالفعل.": "This driver already has a user account.",
  "لا يمكن تغيير نوع حساب آخر أدمن في النظام.": "The last administrator account cannot be changed to a driver account.",
  "تم حفظ تعديلات الحساب.": "Account changes saved.",
  "تم إنشاء الحساب. شارك اسم المستخدم وكلمة المرور مع صاحبه بشكل آمن.": "Account created. Share the username and password securely with its owner.",
  "لا يمكن حذف السيارة لوجود رحلة لم تُسجّل عودتها بعد.": "This truck cannot be deleted because it has an unreturned trip.",
  "لا يمكن حذف السائق لارتباطه برحلة لم تُسجّل عودتها بعد.": "This driver cannot be deleted because they have an unreturned trip.",
  "هل تريد حذف السيارة ": "Delete truck ",
  "؟ ستبقى وثائقها السابقة محفوظة في الأرشيف.": "? Previous documents will remain in the archive.",
  "هل تريد حذف السائق ": "Delete driver ",
  "؟ ستبقى بياناته ظاهرة في وثائقه السابقة.": "? Their details will remain on previous documents.",
  "تم حذف السيارة من قائمة الأسطول مع الاحتفاظ بوثائقها السابقة.": "Truck removed from the fleet; previous documents were retained.",
  "تم حذف السائق من القائمة مع الاحتفاظ بسجلاته السابقة.": "Driver removed from the list; previous records were retained.",
  "لم تُحذف السيارات المحددة؛ لا توجد سيارة آمنة للحذف ضمن الاختيار.": "No selected trucks were deleted; none were safe to delete.",
  "لم يُحذف السائقون المحددون؛ لا يوجد سائق آمن للحذف ضمن الاختيار.": "No selected drivers were deleted; none were safe to delete.",
  " وسيتم تخطي ": " Skipping ",
  " سيارة مرتبطة برحلة لم تُعد.": " truck(s) with unreturned trips.",
  " سائق مرتبط برحلة لم تُعد.": " driver(s) with unreturned trips.",
  "تأكيد حذف ": "Confirm deletion of ",
  " سيارة؟ ستبقى الوثائق السابقة في الأرشيف.": " truck(s)? Previous documents will remain in the archive.",
  " سائق؟ ستبقى سجلاتهم السابقة في الأرشيف.": " driver(s)? Previous records will remain in the archive.",
  "تم حذف ": "Deleted ",
  " سيارة.": " truck(s).",
  " سائق.": " driver(s).",
  " تم الإبقاء على ": " Kept ",
  " لارتباطها برحلات نشطة.": " due to active trips.",
  " سائق لارتباطه برحلات نشطة.": " driver(s) due to active trips.",
  "تم تسجيل عودة الحاوية وتحديث حالة الشاحنة.": "Container return recorded and truck status updated.",
  "أدخل رقم إيصال التسليم EIR (اختياري):": "Enter the EIR delivery receipt number (optional):",
  "تعذر العثور على الوثيقة.": "Document not found.",
  "اسمح بالنوافذ المنبثقة لعرض نسخة الطباعة.": "Allow pop-ups to view the print copy.",
  "تعذر تحميل مكتبة Excel. تحقق من اتصال الإنترنت ثم أعد المحاولة.": "Could not load the Excel library. Check your internet connection and try again.",
  "تم تصدير ": "Exported ",
  " عملية إلى Excel.": " operation(s) to Excel.",
  "تم إنشاء وثيقة العرض ": "Demo document ",
  " وحفظها محلياً.": " created and saved locally.",
  "اختر بياناً جمركياً مفسوحاً أولاً.": "Select a cleared customs declaration first.",
  "سبق إصدار وثيقة لهذا البيان.": "A document has already been issued for this declaration.",
  "اختر شاحنة متاحة.": "Select an available truck.",
  "اختر سائقاً نشطاً.": "Select an active driver.",
  "أكمل اسم الشركة ووجهة التسليم.": "Enter the company name and delivery destination.",
  "تعذر العثور على السائق المحدد.": "The selected driver could not be found.",
  "تم تحديث حالة السيارة.": "Truck status updated.",
  "تم تحديث السائق المعيّن للسيارة.": "Assigned driver updated.",
  "أقسام السائق": "Driver Sections",
  "الطلبات": "Requests",
  "طلبات جديدة": "New Requests",
  "قبول الطلب": "Accept Request",
  "قبول الرحلة": "Accept Trip",
  "معلومات الطلب": "Request Details",
  "طلب جديد من الإدارة": "New request from the administration",
  "طلب جديد": "New Request",
  "لا يوجد حساب نشط": "No active account",
  "بانتظار قبولك": "Awaiting your acceptance",
  "بانتظار قبول السائق": "Awaiting Driver Acceptance",
  "بانتظار القبول": "Awaiting Acceptance",
  "لا توجد طلبات جديدة حالياً.": "There are no new requests right now.",
  "ستظهر هنا الرحلات التي يعيّنها لك مدير النظام.": "Trips assigned to you by the administrator will appear here.",
  "بعد قبول الطلب ستظهر مراحل الرحلة هنا.": "The trip stages will appear here after you accept the request.",
  "راجع تفاصيل الرحلة قبل القبول.": "Review the trip details before accepting.",
  "قبول الرحلة وبدء التتبع": "Accept Trip and Start Tracking",
  "تم قبول الرحلة. ابدأ التوجه إلى الميناء.": "Trip accepted. Start heading to the port.",
  "أنشئ حساباً للسائق المحدد قبل تعيين رحلة له.": "Create an account for the selected driver before assigning a trip.",
  "تم تحديث مرحلة الرحلة.": "Trip stage updated.",
  "لا يمكن تحديث مرحلة هذه الرحلة.": "This trip stage cannot be updated.",
  "لا يمكن قبول هذا الطلب.": "This request cannot be accepted.",
  "تأكيد المرحلة التالية": "Confirm Next Stage",
  "تاريخ الرحلة": "Trip Date",
  "الحاوية والمقاس": "Container & Size",
  "الميناء ووجهة التسليم": "Port & Delivery Destination",
  "موعد إعادة الحاوية": "Container Return Due",
  "طلب الرحلة": "Trip Request",
  "وثيقة الرحلة": "Trip Document",
  "في الطريق إلى الميناء": "En Route to Port",
  "تم استلام الحاوية": "Container Picked Up",
  "في الطريق للعميل": "En Route to Customer",
  "تم الوصول إلى العميل": "Arrived at Customer",
  "تم التسليم": "Delivered",
  "في الطريق للعودة": "Returning",
  "تم إعادة الفارغ": "Empty Container Returned",
  "تأكيد استلام الحاوية": "Confirm Container Pickup",
  "تأكيد الانطلاق إلى العميل": "Confirm Departure to Customer",
  "تأكيد الوصول إلى العميل": "Confirm Arrival at Customer",
  "تأكيد تسليم الحاوية": "Confirm Container Delivery",
  "تأكيد بدء العودة": "Confirm Return Journey",
  "تأكيد إعادة الفارغ": "Confirm Empty Container Return",
  "رقم إيصال التسليم EIR (اختياري)": "EIR Delivery Receipt Number (Optional)",
  "الرحلة مكتملة": "Trip Completed",
  "قيد التنفيذ": "In Progress",
  "السائق لم يقبل الطلب بعد": "The driver has not accepted the request yet",
  "مقبولة": "Accepted",
  "الخطوة": "Step",
  "من أصل": "of",
  "تم تسجيل إعادة الفارغ وإكمال الرحلة.": "Empty container return recorded; trip completed.",
  "تعذر حفظ مرحلة الرحلة.": "Could not save the trip stage.",
  "تم قبول طلب الرحلة.": "Trip request accepted.",
  "لا يمكن قبول طلب غير مخصص لحسابك.": "You cannot accept a request that is not assigned to your account.",
  "لا يمكن تغيير حالة شاحنة مرتبطة بطلب بانتظار قبول السائق.": "A truck assigned to a pending driver request cannot have its status changed.",
  "لا يمكن تغيير سائق الشاحنة قبل قبول الطلب أو إلغائه.": "The truck's driver cannot be changed while its request is pending.",
  "لا توجد وثائق نقل بعد.": "There are no transport documents yet.",
  "الرحلة": "Trip",
  "موعد التسليم": "Delivery Due",
  "عميل": "Customer",
  "وجهة العميل": "Customer Destination",
  "قبول الطلب وبدء الرحلة": "Accept Request and Start Trip",
  "تابع مراحل الرحلة وسجّل كل تحديث عند حدوثه.": "Track the trip stages and record each update as it happens.",
  "المرحلة الحالية": "Current Stage",
  "الخطوات المتبقية": "Remaining Steps",
  "تم": "Done",
  "نشطة": "Active",
  "طلب": "request",
  "طلبات": "requests",
  "رحلة": "trip",
  "رحلات": "trips",
  "السائقون": "Drivers",
  "سائق": "Driver",
  "اختر": "Select",
  "أو": "or",
  "عملية": "operation",
  "عمليات": "operations",
  "اختر سائقاً نشطاً للسيارة.": "Select an active driver for this truck.",
  "رقم الأسطول أو اللوحة أو الرقم التسلسلي مسجل مسبقاً.": "Fleet number, plate, or serial number is already registered.",
  "بيانات الشاحنة مسجلة مسبقاً.": "Truck details are already registered.",
  "تمت إضافة الشاحنة.": "Truck added.",
  "رقم الهوية أو جواز السفر مسجل مسبقاً.": "ID or passport number is already registered.",
  "بيانات السائق مسجلة مسبقاً.": "Driver details are already registered.",
  "تمت إضافة السائق.": "Driver added.",
  "تم تحديث بيانات الشاحنة.": "Truck details updated.",
  "تم حذف السيارة نهائياً من قاعدة البيانات؛ بقيت وثائقها وتقاريرها السابقة محفوظة.": "The truck was permanently deleted from the database; its previous documents and reports remain available.",
  " نهائياً من قاعدة البيانات؟ ستبقى رحلاتها ووثائقها السابقة محفوظة في الأرشيف.": " permanently from the database? Its trips and previous documents will remain in the archive.",
  " سيارة نهائياً من قاعدة البيانات؟ ستبقى رحلاتها ووثائقها السابقة محفوظة في الأرشيف.": " truck(s) permanently from the database? Their trips and previous documents will remain in the archive.",
  "تم تحديث بيانات السائق.": "Driver details updated.",
  "يتطلب النظام اتصالاً بخادم الشركة. لا تُحفظ بيانات العمل على هذا الجهاز.": "A connection to the company server is required. Business data is not stored on this device.",
  "بيانات مركزية آمنة": "Secure central data",
  "تُحفظ العمليات على خادم الشركة.": "Operations are stored on the company server.",
  "حالة الخدمات الحكومية من الخادم": "Government service status from the server",
  "غير مربوط": "Not connected",
  "تعذر التحقق": "Could not verify",
  "لن تُعرض الخدمة على أنها متصلة حتى ينجح فحص الاتصال الرسمي.": "A service will not be marked connected until its official connection test succeeds.",
  "يتم الاستعلام من خلال خدمة فسح المعتمدة فقط.": "Clearance lookups are performed only through the approved Fasah service.",
  "اتصال رسمي": "Official connection",
  "لا تُستخدم بيانات محاكاة عند تعذر الوصول إلى المنصة.": "Mock data is never used when the platform is unavailable.",
  "أنشئ طلب رحلة للسائق بعد التحقق من بيانات الفسح.": "Create a driver trip request after validating clearance details.",
  "سيصدر رقم وثيقة رسمي فقط بعد نجاح طلب منصة بيان.": "An official document number is shown only after a successful response from Bayan.",
  "إنشاء طلب الرحلة لا يعني صدور وثيقة حكومية. يظهر رقم بيان بعد استلام تأكيد المنصة فقط.": "Creating a trip request does not issue a government document. A Bayan number appears only after platform confirmation.",
  "تم إنشاء طلب الرحلة. وثيقة النقل الرسمية غير صادرة حتى يكتمل الربط المعتمد.": "The trip request was created. No official transport document has been issued because the approved integration is not configured.",
  "مسودة داخلية — غير صادرة": "Internal draft — not issued",
  "تعذر الإصدار الرسمي": "Official issuance failed",
  "ملخص رحلة داخلي": "Internal Trip Summary",
  "مسودة رحلة": "Trip Draft",
  "مسودة": "Draft",
  "مسودة داخلية — غير صادرة من منصة حكومية": "Internal draft — not issued by a government platform",
  "ملخص داخلي للرحلة فقط، ولا يُعد تصريحاً أو وثيقة صادرة من منصة حكومية.": "Internal trip summary only; it is not a permit or a document issued by a government platform.",
  "وثيقة نقل مرتبطة ببيانات الإصدار المستلمة من المنصة.": "Transport document based on issuance data received from the platform.",
  "تظهر الوثائق وطلبات الرحلات المحفوظة في قاعدة بيانات الشركة.": "Documents and trip requests stored in the company database appear here.",
  "استخدم كلمة مرور مختلفة لكل مستخدم. تُخزّن كلمات المرور مجزأة على الخادم.": "Use a different password for each user. Passwords are hashed on the server.",
  "تشغيل مركزي عبر خادم الشركة": "Central operation through the company server",
  "إنشاء طلب الرحلة": "Create Trip Request",
  "إصدار رسمي": "Official issuance",
  "لم يصدر بعد": "Not issued yet",
  "سجّل الدخول للمتابعة إلى الواجهة المناسبة لحسابك.": "Sign in to continue to the workspace for your account.",
  "تُحفظ تحديثات الرحلة على خادم الشركة. لا تمثل هذه التحديثات إصداراً حكومياً.": "Trip updates are saved to the company server. They do not constitute government document issuance.",
  "تعذر الاتصال بالخادم. تحقق من اتصال الشبكة ثم أعد المحاولة.": "Could not connect to the server. Check the network connection and try again.",
  "تم تحديث الحساب. سجّل الدخول مجدداً.": "Account updated. Please sign in again.",
  "تم تصدير التقرير من الخادم.": "Report exported from the server.",
  "لم يتم إنشاء بيانات بديلة أو نتائج محاكاة.": "No substitute or simulated data was generated.",
  "جارٍ الاتصال بخدمة فسح المعتمدة…": "Contacting the approved Fasah service…",
  "تحقق من الرقم أو تأكد من صلاحية الوصول في منصة فسح.": "Check the number or verify your access to Fasah.",
  "كلمة المرور يجب ألا تقل عن ١٢ حرفاً.": "Password must be at least 12 characters.",
  "انتهت الجلسة. سجّل الدخول مجدداً.": "Your session expired. Please sign in again.",
  "الربط الرسمي غير مهيأ حالياً. لم تُستخدم بيانات محاكاة.": "The official integration is not configured. No mock data was used.",
  "لا يمكن تعديل الشاحنة أو حذفها لارتباطها برحلة نشطة.": "This truck cannot be changed or deleted because it has an active trip.",
  "لا يمكن حذف السائق لارتباطه برحلة نشطة.": "This driver cannot be deleted because they have an active trip.",
  "السائق غير متاح أو لديه حساب بالفعل.": "This driver is unavailable or already has an account.",
  "البيان غير متاح أو سبق استخدامه في رحلة.": "This clearance is unavailable or already assigned to a trip.",
  "الشاحنة غير متاحة.": "This truck is unavailable.",
  "طلب الرحلة غير متاح لهذا الحساب.": "This trip request is unavailable to this account.",
  "تم تسجيل عودة الحاوية مسبقاً.": "The container return has already been recorded.",
  "لا يمكن تغيير نوع حساب آخر مدير في النظام.": "The last administrator account cannot be changed.",
  "تم رفض الطلب بسبب مصدر غير موثوق.": "The request was rejected because its origin is not trusted.",
  "تاريخ الطباعة: ": "Print Date: ",
  "الإصدار": "Issuance",
  "الحالة غير معروفة": "Unknown status"
});
const TRANSLATION_ENTRIES = Object.entries(TRANSLATIONS).sort((a, b) => b[0].length - a[0].length);
const originalText = new WeakMap();
const originalAttributes = new WeakMap();
let language = localStorage.getItem(LANGUAGE_KEY) === "en" ? "en" : "ar";
const TRUCK_STATUSES = {
  AVAILABLE: { label: "متاحة", className: "status-available" },
  ASSIGNED: { label: "طلب جديد", className: "status-pending" },
  ON_TRIP: { label: "في رحلة", className: "status-on-trip" },
  MAINTENANCE: { label: "صيانة", className: "status-maintenance" },
  INACTIVE: { label: "غير نشطة", className: "status-neutral" }
};
const TRIP_STAGES = [
  { key: "EN_ROUTE_TO_PORT", label: "في الطريق إلى الميناء", action: "تأكيد استلام الحاوية" },
  { key: "CONTAINER_PICKED_UP", label: "تم استلام الحاوية", action: "تأكيد الانطلاق إلى العميل" },
  { key: "EN_ROUTE_TO_CUSTOMER", label: "في الطريق للعميل", action: "تأكيد الوصول إلى العميل" },
  { key: "ARRIVED_AT_CUSTOMER", label: "تم الوصول إلى العميل", action: "تأكيد تسليم الحاوية" },
  { key: "DELIVERED", label: "تم التسليم", action: "تأكيد بدء العودة" },
  { key: "RETURNING_EMPTY", label: "في الطريق للعودة", action: "تأكيد إعادة الفارغ" },
  { key: "EMPTY_RETURNED", label: "تم إعادة الفارغ", action: "" }
];
const CONTAINER_TYPES = {
  DRY: "جافة",
  REFRIGERATED: "مبردة",
  OPEN_TOP: "سقف مفتوح",
  FLAT_RACK: "مسطحة",
  TANK: "صهريج",
  OTHER: "أخرى"
};
const CLEARANCE_LABELS = {
  CLEARED: { text: "مفسوح", className: "status-issued" },
  PENDING: { text: "قيد الإجراء", className: "status-pending" },
  ON_HOLD: { text: "معلّق", className: "status-maintenance" },
  REJECTED: { text: "مرفوض", className: "status-maintenance" }
};
const EXPENSE_TYPE_LABELS = {
  FUEL: "بنزين",
  MAINTENANCE: "صيانة"
};
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function dateOnly(date = new Date()) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function dateOffset(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return dateOnly(date);
}

let state = {
  trucks: [],
  drivers: [],
  clearances: [],
  docs: [],
  accounts: [],
  ports: [],
  tripExpenses: [],
  fasahAppointments: [],
  emptyReturnInvoices: [],
  tariffs: [],
  invoices: [],
  customers: [],
  supplierCompany: null
};
let editingTariffId = null;
let currentPrintableInvoiceId = null;
let invoiceWizardMode = "trips";
let manualInvoiceItems = [];
let latestFasahPdfExtraction = null;
let emptyReturnPdfPreviewIdentity = "";
let editingEmptyReturnInvoiceId = null;
let emptyReturnAutoCustomerId = "";
let emptyReturnAutoDriverName = "";
let toastTimer;
let currentAccount = null;
let fasahSearchSequence = 0;
let pendingFasahAppointmentId = null;
let editingFasahAppointmentId = null;
let editingDomesticTripId = null;
let editingTripExpenseId = null;
let editingAccountId = null;
let editingTruckId = null;
let editingDriverId = null;
let activeDriverTab = "requests";
let trackingLastUpdatedAt = null;
let trackingRefreshInFlight = false;
let editingClearanceId = null;
let issueDriverMatchSequence = 0;
let autoMatchedIssueSelection = null;
let transportReferenceExtractionSequence = 0;
let transportReferenceExtractionInFlight = false;
const selectedTruckIds = new Set();
const selectedArchiveTripIds = new Set();
const selectedDriverIds = new Set();

function translateText(value) {
  let result = String(value ?? "");
  if (language !== "en") return result;
  for (const [arabic, english] of TRANSLATION_ENTRIES) result = result.replaceAll(arabic, english);
  return result;
}

function localizeDocument() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = translateText("عَالَمُ الشَّمَالِ | إدارة النقل والحاويات");
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const translated = translateText(originalText.get(node));
    if (node.nodeValue !== translated) node.nodeValue = translated;
  }
  $$("[placeholder], [aria-label], [title]").forEach(element => {
    let originals = originalAttributes.get(element);
    if (!originals) {
      originals = {};
      originalAttributes.set(element, originals);
    }
    ["placeholder", "aria-label", "title"].forEach(name => {
      if (element.hasAttribute(name) && !(name in originals)) originals[name] = element.getAttribute(name);
      if (name in originals) {
        const translated = translateText(originals[name]);
        if (element.getAttribute(name) !== translated) element.setAttribute(name, translated);
      }
    });
  });
  $$("[data-pdf-translation]").forEach(element => {
    setPdfToolText(element, element.dataset.pdfTranslation, JSON.parse(element.dataset.pdfTranslationValues || "{}"));
  });
  $$("[data-language-toggle]").forEach(button => {
    const label = language === "ar" ? "English" : "العربية";
    const ariaLabel = language === "ar" ? "Switch to English" : "التبديل إلى العربية";
    if (button.textContent !== label) button.textContent = label;
    if (button.getAttribute("aria-label") !== ariaLabel) button.setAttribute("aria-label", ariaLabel);
  });
}

let pdfLibPromise = null;
let pdfJsPromise = null;
let pdfToolObjectUrls = [];
let pdfEditorPreviewDocument = null;
let pdfEditorRenderTask = null;
let pdfEditorRenderSequence = 0;
let pdfEditorRenderScale = 1;

function setPdfToolText(element, translationKey, values = {}) {
  element.dataset.pdfTranslation = translationKey;
  element.dataset.pdfTranslationValues = JSON.stringify(values);
  let message = translateText(translationKey);
  for (const [key, value] of Object.entries(values)) {
    message = message.replaceAll(`{${key}}`, String(value));
  }
  element.textContent = message;
}

function createPdfToolError(translationKey, values = {}) {
  const error = new Error(translationKey);
  error.pdfTranslationKey = translationKey;
  error.pdfTranslationValues = values;
  return error;
}

function validatePdfFile(file) {
  if (!file) throw createPdfToolError("اختر ملف PDF أولاً.");
  if (!/\.pdf$/i.test(file.name) && file.type !== "application/pdf") {
    throw createPdfToolError("اختر ملف PDF صالحاً.");
  }
  if (file.size < 5) throw createPdfToolError("ملف PDF فارغ أو غير صالح.");
  return file;
}

function loadPdfLibrary() {
  if (window.PDFLib?.PDFDocument) return Promise.resolve(window.PDFLib);
  if (pdfLibPromise) return pdfLibPromise;

  pdfLibPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "/vendor/pdf-lib.min.js";
    script.async = true;
    script.onload = () => {
      if (window.PDFLib?.PDFDocument) resolve(window.PDFLib);
      else reject(createPdfToolError("تعذر تحميل مكتبة PDF من الخادم. أعد تحميل الصفحة أو تواصل مع المسؤول."));
    };
    script.onerror = () => reject(createPdfToolError("تعذر تحميل مكتبة PDF من الخادم. أعد تحميل الصفحة أو تواصل مع المسؤول."));
    document.head.appendChild(script);
  }).catch(error => {
    pdfLibPromise = null;
    throw error;
  });
  return pdfLibPromise;
}

function clearPdfToolOutputs() {
  pdfToolObjectUrls.forEach(url => URL.revokeObjectURL(url));
  pdfToolObjectUrls = [];
  $("#pdf-split-results").replaceChildren();
}

function showPdfToolStatus(element, message, isError = false, values = {}) {
  const translation = typeof message === "string"
    ? { translationKey: message, values }
    : message;
  setPdfToolText(element, translation.translationKey, translation.values || {});
  element.classList.toggle("error", isError);
}

function createPdfDownload(bytes, filename) {
  createPdfToolDownload(bytes, filename, "application/pdf");
}

function createPdfToolDownload(bytes, filename, contentType) {
  const url = URL.createObjectURL(new Blob([bytes], { type: contentType }));
  pdfToolObjectUrls.push(url);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
}

function loadPdfJs() {
  if (!pdfJsPromise) {
    pdfJsPromise = import("/vendor/pdfjs/build/pdf.mjs").then(pdfjs => {
      pdfjs.GlobalWorkerOptions.workerSrc = "/vendor/pdfjs/build/pdf.worker.min.mjs";
      return pdfjs;
    }).catch(error => {
      pdfJsPromise = null;
      throw error;
    });
  }
  return pdfJsPromise;
}

async function handlePdfMerge(event) {
  event.preventDefault();
  const files = Array.from($("#pdf-merge-files").files || []);
  const status = $("#pdf-merge-status");
  const button = $("#pdf-merge-button");
  clearPdfToolOutputs();
  if (files.length < 2) {
    showPdfToolStatus(status, "اختر ملفين PDF على الأقل للدمج.", true);
    return;
  }

  button.disabled = true;
  showPdfToolStatus(status, "جارٍ تحميل المكتبة ومعالجة الملف...");
  try {
    files.forEach(validatePdfFile);
    const { PDFDocument } = await loadPdfLibrary();
    const merged = await PDFDocument.create();
    for (const file of files) {
      const source = await PDFDocument.load(await file.arrayBuffer());
      const pages = await merged.copyPages(source, source.getPageIndices());
      pages.forEach(page => merged.addPage(page));
    }
    createPdfDownload(await merged.save(), "merged.pdf");
    showPdfToolStatus(status, "تم دمج الملفات وتنزيل ملف PDF الموحد.");
  } catch (error) {
    console.error("PDF merge failed:", error);
    showPdfToolStatus(status, {
      translationKey: error.pdfTranslationKey || "تعذر دمج الملفات. تأكد من أن كل الملفات صالحة وغير محمية بكلمة مرور.",
      values: error.pdfTranslationValues
    }, true);
  } finally {
    button.disabled = false;
  }
}

function parsePdfPageRanges(value, pageCount) {
  const parts = value.split(",").map(part => part.trim());
  if (!parts.length || parts.some(part => !/^\d+(?:\s*-\s*\d+)?$/.test(part))) {
    throw createPdfToolError("أدخل نطاقات صفحات صحيحة مثل 1-3, 5.");
  }

  const ranges = parts.map(part => {
    const [startText, endText = startText] = part.split("-").map(value => value.trim());
    const start = Number(startText);
    const end = Number(endText);
    if (start < 1 || end < start) {
      throw createPdfToolError("النطاق من {start} إلى {end} غير صالح.", { start: startText, end: endText });
    }
    if (end > pageCount) {
      throw createPdfToolError("النطاق من {start} إلى {end} خارج عدد صفحات الملف ({count}).", {
        start: startText, end: endText, count: pageCount
      });
    }
    return { start, end };
  });

  const pages = new Set();
  for (const range of ranges) {
    for (let page = range.start; page <= range.end; page += 1) {
      if (pages.has(page)) throw createPdfToolError("تتداخل نطاقات الصفحات المحددة.");
      pages.add(page);
    }
  }
  return ranges;
}

async function handlePdfSplit(event) {
  event.preventDefault();
  const file = $("#pdf-split-file").files[0];
  const status = $("#pdf-split-status");
  const button = $("#pdf-split-button");
  const results = $("#pdf-split-results");
  clearPdfToolOutputs();
  button.disabled = true;
  showPdfToolStatus(status, "جارٍ تحميل المكتبة ومعالجة الملف...");
  try {
    validatePdfFile(file);
    const { PDFDocument } = await loadPdfLibrary();
    const source = await PDFDocument.load(await file.arrayBuffer());
    const ranges = parsePdfPageRanges($("#pdf-split-ranges").value, source.getPageCount());
    for (const range of ranges) {
      const output = await PDFDocument.create();
      const indices = Array.from({ length: range.end - range.start + 1 }, (_, index) => range.start - 1 + index);
      const pages = await output.copyPages(source, indices);
      pages.forEach(page => output.addPage(page));
      const bytes = await output.save();
      const pagesLabel = range.start === range.end ? String(range.start) : `${range.start}-${range.end}`;
      const link = document.createElement("a");
      const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
      pdfToolObjectUrls.push(url);
      link.href = url;
      link.download = `${file.name.replace(/\.pdf$/i, "")}-pages-${pagesLabel}.pdf`;
      setPdfToolText(link, "تنزيل PDF للنطاق {pages}", { pages: pagesLabel });
      results.append(link);
    }
    showPdfToolStatus(status, "الملف يحتوي على {pageCount} صفحة، وتم تجهيز {fileCount} ملفات للتنزيل.", false, {
      pageCount: source.getPageCount(), fileCount: ranges.length
    });
  } catch (error) {
    console.error("PDF split failed:", error);
    showPdfToolStatus(status, {
      translationKey: error.pdfTranslationKey || "تعذر تقسيم الملف. تأكد من أن الملف صالح وغير محمي بكلمة مرور.",
      values: error.pdfTranslationValues
    }, true);
  } finally {
    button.disabled = false;
  }
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function createStoredZip(entries) {
  const encoder = new TextEncoder();
  const localRecords = [];
  const centralRecords = [];
  let offset = 0;

  entries.forEach(({ name, content }) => {
    const nameBytes = encoder.encode(name);
    const data = encoder.encode(content);
    const checksum = crc32(data);
    const local = new Uint8Array(30 + nameBytes.length + data.length);
    const localView = new DataView(local.buffer);
    localView.setUint32(0, 0x04034b50, true);
    localView.setUint16(4, 20, true);
    localView.setUint16(6, 0x0800, true);
    localView.setUint16(8, 0, true);
    localView.setUint32(14, checksum, true);
    localView.setUint32(18, data.length, true);
    localView.setUint32(22, data.length, true);
    localView.setUint16(26, nameBytes.length, true);
    local.set(nameBytes, 30);
    local.set(data, 30 + nameBytes.length);
    localRecords.push(local);

    const central = new Uint8Array(46 + nameBytes.length);
    const centralView = new DataView(central.buffer);
    centralView.setUint32(0, 0x02014b50, true);
    centralView.setUint16(4, 20, true);
    centralView.setUint16(6, 20, true);
    centralView.setUint16(8, 0x0800, true);
    centralView.setUint16(10, 0, true);
    centralView.setUint32(16, checksum, true);
    centralView.setUint32(20, data.length, true);
    centralView.setUint32(24, data.length, true);
    centralView.setUint16(28, nameBytes.length, true);
    centralView.setUint32(42, offset, true);
    central.set(nameBytes, 46);
    centralRecords.push(central);
    offset += local.length;
  });

  const centralSize = centralRecords.reduce((size, record) => size + record.length, 0);
  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(8, entries.length, true);
  endView.setUint16(10, entries.length, true);
  endView.setUint32(12, centralSize, true);
  endView.setUint32(16, offset, true);
  return new Blob([...localRecords, ...centralRecords, end], {
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  });
}

function escapeXml(value) {
  return String(value).replace(/[<>&"']/g, character => ({
    "<": "&lt;", ">": "&gt;", "&": "&amp;", "\"": "&quot;", "'": "&apos;"
  })[character]);
}

function buildWordDocument(pageLines) {
  const paragraphs = [];
  pageLines.forEach((lines, pageIndex) => {
    lines.forEach(line => {
      const rtl = /[\u0600-\u06ff]/i.test(line);
      const paragraphDirection = rtl ? "<w:pPr><w:bidi/></w:pPr>" : "";
      const runDirection = rtl ? "<w:rPr><w:rtl/><w:lang w:val=\"ar-SA\"/></w:rPr>" : "";
      paragraphs.push(`<w:p>${paragraphDirection}<w:r>${runDirection}<w:t xml:space="preserve">${escapeXml(line)}</w:t></w:r></w:p>`);
    });
    if (pageIndex < pageLines.length - 1) paragraphs.push("<w:p><w:r><w:br w:type=\"page\"/></w:r></w:p>");
  });

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${paragraphs.join("")}<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720" w:header="360" w:footer="360" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  return createStoredZip([
    {
      name: "[Content_Types].xml",
      content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`
    },
    {
      name: "_rels/.rels",
      content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`
    },
    { name: "word/document.xml", content: documentXml }
  ]);
}

async function extractPdfPages(file) {
  const pdfjs = await loadPdfJs();
  const loadingTask = pdfjs.getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
    cMapUrl: "/vendor/pdfjs/cmaps/",
    cMapPacked: true,
    standardFontDataUrl: "/vendor/pdfjs/standard_fonts/"
  });
  const document = await loadingTask.promise;
  const pages = [];
  try {
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
      const page = await document.getPage(pageNumber);
      const content = await page.getTextContent();
      const lines = [];
      let line = "";
      content.items.forEach(item => {
        if (typeof item.str !== "string") return;
        line += item.str;
        if (item.hasEOL) {
          if (line.trim()) lines.push(line.trim());
          line = "";
        }
      });
      if (line.trim()) lines.push(line.trim());
      pages.push(lines);
    }
    return pages;
  } finally {
    await document.destroy();
  }
}

function pdfOutputName(filename, suffix) {
  const base = filename.replace(/\.pdf$/i, "").replace(/[<>:"/\\|?*\x00-\x1f]/g, "_") || "document";
  return `${base}-${suffix}`;
}

async function handlePdfToWord(event) {
  event.preventDefault();
  const file = $("#pdf-word-file").files[0];
  const status = $("#pdf-word-status");
  const button = $("#pdf-word-button");
  button.disabled = true;
  showPdfToolStatus(status, "جارٍ استخراج النصوص من ملف PDF...");
  try {
    validatePdfFile(file);
    const pages = await extractPdfPages(file);
    if (!pages.some(lines => lines.length)) {
      throw createPdfToolError("لا يوجد نص قابل للاستخراج في هذا الملف. قد يكون ممسوحاً ضوئياً أو محمياً.");
    }
    showPdfToolStatus(status, "جارٍ تجهيز ملف Word...");
    const wordFile = buildWordDocument(pages);
    createPdfToolDownload(wordFile, pdfOutputName(file.name, "converted.docx"),
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
    showPdfToolStatus(status, "تم تحويل PDF وتنزيل مستند Word.");
  } catch (error) {
    console.error("PDF to Word conversion failed:", error);
    showPdfToolStatus(status, error.pdfTranslationKey
      ? { translationKey: error.pdfTranslationKey, values: error.pdfTranslationValues }
      : "تعذر تحويل ملف PDF إلى Word. تأكد من سلامة الملف وحاول مجدداً.", true);
  } finally {
    button.disabled = false;
  }
}

function updatePdfEditorTextOverlay() {
  const overlay = $("#pdf-edit-text-overlay");
  const canvas = $("#pdf-edit-preview-canvas");
  const text = $("#pdf-edit-text").value;
  if (!text || canvas.classList.contains("hidden")) {
    overlay.classList.add("hidden");
    return;
  }
  const rtl = /[\u0600-\u06ff]/i.test(text);
  const displayScale = canvas.clientWidth / canvas.width;
  overlay.textContent = text;
  overlay.dir = rtl ? "rtl" : "ltr";
  overlay.style.left = `${$("#pdf-edit-x").value}%`;
  overlay.style.top = `${$("#pdf-edit-y").value}%`;
  overlay.style.fontSize = `${Number($("#pdf-edit-font-size").value) * (96 / 72) * pdfEditorRenderScale * displayScale}px`;
  overlay.style.color = $("#pdf-edit-color").value;
  overlay.style.textAlign = rtl ? "right" : "left";
  overlay.classList.remove("hidden");
}

async function renderPdfEditorPreview() {
  if (!pdfEditorPreviewDocument) return;
  const pageNumber = Number($("#pdf-edit-page").value);
  if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > pdfEditorPreviewDocument.numPages) {
    throw createPdfToolError("اختر رقم صفحة صحيحاً ضمن عدد صفحات الملف.");
  }

  const sequence = ++pdfEditorRenderSequence;
  if (pdfEditorRenderTask) pdfEditorRenderTask.cancel();
  const page = await pdfEditorPreviewDocument.getPage(pageNumber);
  const canvas = $("#pdf-edit-preview-canvas");
  const context = canvas.getContext("2d", { alpha: false });
  const baseViewport = page.getViewport({ scale: 1 });
  pdfEditorRenderScale = Math.min(1.5, Math.max(0.25, canvas.parentElement.clientWidth / baseViewport.width));
  const viewport = page.getViewport({ scale: pdfEditorRenderScale });
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  const renderTask = page.render({ canvasContext: context, viewport });
  pdfEditorRenderTask = renderTask;
  try {
    await renderTask.promise;
  } catch (error) {
    if (error.name === "RenderingCancelledException") return;
    throw error;
  }
  if (sequence !== pdfEditorRenderSequence) return;
  canvas.classList.remove("hidden");
  $("#pdf-edit-preview-empty").classList.add("hidden");
  updatePdfEditorTextOverlay();
}

async function handlePdfEditorFileChange() {
  const file = $("#pdf-edit-file").files[0];
  const status = $("#pdf-edit-status");
  const button = $("#pdf-edit-button");
  const canvas = $("#pdf-edit-preview-canvas");
  button.disabled = true;
  canvas.classList.add("hidden");
  $("#pdf-edit-preview-empty").classList.remove("hidden");
  if (!file) return;

  showPdfToolStatus(status, "جارٍ تحميل مكتبة PDF ومعاينة الصفحة...");
  try {
    validatePdfFile(file);
    if (pdfEditorRenderTask) pdfEditorRenderTask.cancel();
    if (pdfEditorPreviewDocument) await pdfEditorPreviewDocument.destroy();
    pdfEditorPreviewDocument = null;
    const pdfjs = await loadPdfJs();
    const loadingTask = pdfjs.getDocument({
      data: new Uint8Array(await file.arrayBuffer()),
      cMapUrl: "/vendor/pdfjs/cmaps/",
      cMapPacked: true,
      standardFontDataUrl: "/vendor/pdfjs/standard_fonts/"
    });
    pdfEditorPreviewDocument = await loadingTask.promise;
    const pageInput = $("#pdf-edit-page");
    pageInput.max = String(pdfEditorPreviewDocument.numPages);
    pageInput.value = "1";
    await renderPdfEditorPreview();
    showPdfToolStatus(status, "تم تحميل {count} صفحة.", false, { count: pdfEditorPreviewDocument.numPages });
    button.disabled = false;
  } catch (error) {
    console.error("PDF preview failed:", error);
    showPdfToolStatus(status, error.pdfTranslationKey
      ? { translationKey: error.pdfTranslationKey, values: error.pdfTranslationValues }
      : "تعذر تحميل ملف PDF للمعاينة. تحقق من سلامة الملف.", true);
  }
}

async function handlePdfEditorPageChange() {
  try {
    await renderPdfEditorPreview();
  } catch (error) {
    showPdfToolStatus($("#pdf-edit-status"), error.pdfTranslationKey
      ? { translationKey: error.pdfTranslationKey, values: error.pdfTranslationValues }
      : "اختر رقم صفحة صحيحاً ضمن عدد صفحات الملف.", true);
  }
}

function setPdfEditorPosition(event) {
  const canvas = $("#pdf-edit-preview-canvas");
  const bounds = canvas.getBoundingClientRect();
  $("#pdf-edit-x").value = String(Math.round(Math.min(100, Math.max(0, (event.clientX - bounds.left) / bounds.width * 100))));
  $("#pdf-edit-y").value = String(Math.round(Math.min(100, Math.max(0, (event.clientY - bounds.top) / bounds.height * 100))));
  updatePdfEditorTextOverlay();
}

function renderPdfTextImage(text, fontSize, maxWidthPoints, maxHeightPoints, color) {
  const scale = 3;
  const pixelsPerPoint = (96 / 72) * scale;
  const fontSizePixels = fontSize * pixelsPerPoint;
  const padding = 4 * scale;
  const measureCanvas = document.createElement("canvas");
  const measureContext = measureCanvas.getContext("2d");
  const rtl = /[\u0600-\u06ff]/i.test(text);
  measureContext.font = `${fontSizePixels}px "IBM Plex Sans Arabic", Tahoma, Arial, sans-serif`;
  measureContext.direction = rtl ? "rtl" : "ltr";
  const maxCanvasWidth = Math.floor(maxWidthPoints * pixelsPerPoint);
  const availableTextWidth = maxCanvasWidth - padding * 2;
  const maxCanvasHeight = Math.floor(maxHeightPoints * pixelsPerPoint);
  if (availableTextWidth <= 0 || maxCanvasHeight <= padding * 2) {
    throw createPdfToolError("النص يتجاوز حدود الصفحة، غيّر موضعه أو حجم الخط.");
  }
  const lines = [];
  text.split(/\r?\n/).forEach(sourceLine => {
    const words = sourceLine.split(/\s+/).filter(Boolean);
    let line = "";
    words.forEach(word => {
      const candidate = line ? `${line} ${word}` : word;
      if (line && measureContext.measureText(candidate).width > availableTextWidth) {
        lines.push(line);
        line = "";
      }
      if (measureContext.measureText(word).width > availableTextWidth) {
        let chunk = "";
        for (const character of word) {
          if (chunk && measureContext.measureText(chunk + character).width > availableTextWidth) {
            lines.push(chunk);
            chunk = character;
          } else {
            chunk += character;
          }
        }
        line = chunk;
      } else {
        line = line ? `${line} ${word}` : word;
      }
    });
    lines.push(line);
  });

  const lineHeight = fontSizePixels * 1.35;
  const outputHeight = Math.ceil(lines.length * lineHeight + padding * 2);
  if (outputHeight > maxCanvasHeight || outputHeight > 10000) {
    throw createPdfToolError("النص يتجاوز حدود الصفحة، غيّر موضعه أو حجم الخط.");
  }
  const contentWidth = Math.max(1, ...lines.map(line => measureContext.measureText(line).width));
  const canvas = document.createElement("canvas");
  const outputWidth = Math.min(maxCanvasWidth, Math.ceil(contentWidth + padding * 2));
  if (!outputWidth || outputWidth > 10000) {
    throw createPdfToolError("تعذر إضافة النص إلى ملف PDF. تحقق من الملف والموضع وحاول مجدداً.");
  }
  canvas.width = outputWidth;
  canvas.height = outputHeight;
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.font = measureContext.font;
  context.direction = rtl ? "rtl" : "ltr";
  context.textAlign = rtl ? "right" : "left";
  context.textBaseline = "top";
  context.fillStyle = color;
  lines.forEach((line, index) => {
    context.fillText(line, rtl ? canvas.width - padding : padding, padding + index * lineHeight);
  });
  const imageData = atob(canvas.toDataURL("image/png").split(",")[1]);
  const pngBytes = Uint8Array.from(imageData, character => character.charCodeAt(0));
  return {
    bytes: pngBytes,
    width: canvas.width / pixelsPerPoint,
    height: canvas.height / pixelsPerPoint
  };
}

async function handlePdfEditorSubmit(event) {
  event.preventDefault();
  const file = $("#pdf-edit-file").files[0];
  const status = $("#pdf-edit-status");
  const button = $("#pdf-edit-button");
  button.disabled = true;
  showPdfToolStatus(status, "جارٍ تجهيز ملف PDF للتنزيل...");
  try {
    validatePdfFile(file);
    const { PDFDocument } = await loadPdfLibrary();
    const pdf = await PDFDocument.load(await file.arrayBuffer());
    const pageNumber = Number($("#pdf-edit-page").value);
    const xPercent = Number($("#pdf-edit-x").value);
    const yPercent = Number($("#pdf-edit-y").value);
    const fontSize = Number($("#pdf-edit-font-size").value);
    const text = $("#pdf-edit-text").value.trim();
    if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > pdf.getPageCount()) {
      throw createPdfToolError("اختر رقم صفحة صحيحاً ضمن عدد صفحات الملف.");
    }
    if (![xPercent, yPercent, fontSize].every(Number.isFinite)
      || xPercent < 0 || xPercent > 100 || yPercent < 0 || yPercent > 100 || fontSize < 6 || fontSize > 72) {
      throw createPdfToolError("تعذر إضافة النص إلى ملف PDF. تحقق من الملف والموضع وحاول مجدداً.");
    }
    if (!text) throw createPdfToolError("تعذر إضافة النص إلى ملف PDF. تحقق من الملف والموضع وحاول مجدداً.");

    const page = pdf.getPage(pageNumber - 1);
    const { width: pageWidth, height: pageHeight } = page.getSize();
    const x = pageWidth * xPercent / 100;
    const top = pageHeight * yPercent / 100;
    const textImage = renderPdfTextImage(text, fontSize, pageWidth - x, pageHeight - top, $("#pdf-edit-color").value);
    const image = await pdf.embedPng(textImage.bytes);
    page.drawImage(image, { x, y: pageHeight - top - textImage.height, width: textImage.width, height: textImage.height });
    createPdfDownload(await pdf.save(), pdfOutputName(file.name, "edited.pdf"));
    showPdfToolStatus(status, "تمت إضافة النص وتنزيل ملف PDF.");
  } catch (error) {
    console.error("PDF text overlay failed:", error);
    showPdfToolStatus(status, error.pdfTranslationKey
      ? { translationKey: error.pdfTranslationKey, values: error.pdfTranslationValues }
      : "تعذر إضافة النص إلى ملف PDF. تحقق من الملف والموضع وحاول مجدداً.", true);
  } finally {
    button.disabled = false;
  }
}

function updateTodayLabel() {
  const locale = language === "ar" ? "ar-SA-u-ca-gregory" : "en-GB";
  $("#today-label").textContent = new Intl.DateTimeFormat(locale, {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  }).format(new Date());
}

function setLanguage(nextLanguage) {
  if (nextLanguage !== "ar" && nextLanguage !== "en") return;
  language = nextLanguage;
  localStorage.setItem(LANGUAGE_KEY, language);
  updateTodayLabel();
  localizeDocument();
  if (!$("#admin-app").classList.contains("hidden")) {
    const activeView = $(".view.active");
    if (activeView) switchView(activeView.id.replace("view-", ""));
  } else if (!$("#driver-app").classList.contains("hidden")) {
    renderDriverDashboard();
  }
  localizeDocument();
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "—";
  const locale = language === "ar" ? "ar-SA-u-ca-gregory" : "en-GB";
  return new Intl.DateTimeFormat(locale, { day: "2-digit", month: "short", year: "numeric" }).format(date);
}

function formatDateTime(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  const locale = language === "ar" ? "ar-SA-u-ca-gregory" : "en-GB";
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
  }).format(date);
}

function formatCurrency(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "—";
  const locale = language === "ar" ? "ar-SA" : "en-SA";
  return new Intl.NumberFormat(locale, { style: "currency", currency: "SAR" }).format(amount);
}

function showToast(message, isError = false) {
  const toast = $("#toast");
  toast.textContent = translateText(message);
  toast.classList.toggle("error", isError);
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3300);
}

function truckById(id) { return state.trucks.find(item => item.id === id); }
function truckForTrip(doc) {
  return truckById(doc.truckId) || (doc.truckPlateNumber || doc.truckFleetNumber ? {
    plateNumber: doc.truckPlateNumber,
    fleetNumber: doc.truckFleetNumber,
    serialNumber: doc.truckSerialNumber,
    model: doc.truckModel
  } : null);
}
function driverById(id) { return state.drivers.find(item => item.id === id); }
function clearanceById(id) { return state.clearances.find(item => item.id === id); }

function normalizedUsername(value) {
  return String(value || "").trim().toLocaleLowerCase();
}

const API_ERRORS = {
  authentication_required: "انتهت الجلسة. سجّل الدخول مجدداً.",
  driver_account_inactive: "حساب السائق غير نشط. يرجى التواصل مع الإدارة.",
  invalid_driver_phone: "أدخل رقم جوال سعودي صحيحاً بصيغة 9665xxxxxxxx.",
  empty_return_container_mismatch: "رقم الحاوية في فاتورة إعادة الفارغ لا يطابق رقم الحاوية في تذكرة الموعد.",
  invalid_credentials: "اسم المستخدم أو كلمة المرور غير صحيحة.",
  setup_already_complete: "تم إنشاء حساب المدير الأول مسبقاً.",
  record_already_exists: "توجد بيانات مسجلة بهذه القيمة مسبقاً.",
  record_not_found: "السجل المطلوب غير موجود.",
  invalid_trip_expense: "تحقق من مبلغ ونوع المصروف والرحلة.",
  invalid_domestic_trip_input: "تحقق من بيانات رحلة النقل خارج الميناء.",
  invalid_manual_invoice_input: "تحقق من بيانات الفاتورة اليدوية.",
  invoice_number_exists: "رقم الفاتورة مسجل مسبقاً. أدخل رقماً مختلفاً أو اترك الحقل فارغاً لإنشاء رقم تلقائي.",
  invoice_delete_unavailable: "لا يمكن حذف فاتورة مسددة أو ملغاة.",
  invoice_restore_unavailable: "لا يمكن استعادة هذه الفاتورة لأن ارتباطاتها بالرحلات لا يمكن استرجاعها بأمان.",
  invoice_amount_too_large: "إجمالي الفاتورة يتجاوز الحد المسموح به.",
  supplier_company_details_missing: "أكمل اسم الشركة والرقم الضريبي في معلومات الشركات لإنشاء رمز الفاتورة.",
  domestic_trip_unavailable: "لا يمكن تعديل أو حذف الرحلة بعد بدء تنفيذها أو إصدار فاتورة أو تسجيل مصروفات.",
  domestic_trip_already_sent: "تم إرسال الطلب للسائق بالفعل ولا يمكن إلغاء الإرسال.",
  expense_trip_unavailable: "لا يمكن إضافة تكلفة لهذه الرحلة.",
  driver_only: "هذه الخدمة متاحة لحسابات السائقين فقط.",
  invalid_excel_file: "تعذر قراءة ملف Excel. ارفع ملفاً صالحاً بصيغة .xlsx.",
  invalid_fasah_pdf: "تعذر قراءة الملف. ارفع تذكرة فسح بصيغة PDF ولا يتجاوز حجمها 5 MB.",
  invalid_empty_return_invoice_files: "ارفع تذكرة الموعد وفاتورة إعادة الفارغ بصيغة PDF.",
  unsupported_empty_return_invoice_pdf: "الملف ليس فاتورة إعادة فارغ بالتنسيق المدعوم.",
  empty_return_invoice_pdf_text_unavailable: "لا يحتوي ملف الفاتورة على نص قابل للقراءة. استخدم PDF نصياً غير ممسوح ضوئياً.",
  empty_return_invoice_pdf_page_limit: "تتجاوز الفاتورة الحد الأقصى البالغ 20 صفحة للاستخراج.",
  invalid_empty_return_invoice_pdf: "تعذر قراءة فاتورة إعادة الفارغ.",
  invalid_empty_return_invoice: "تحقق من بيانات الفاتورة ومجاميعها.",
  empty_return_invoice_customer_not_found: "اختر شركة مسجلة من شاشة معلومات الشركات.",
  empty_return_invoice_customer_mismatch: "الشركة المختارة لا تطابق الشركة المرتبطة بالرحلة.",
  empty_return_invoice_trip_mismatch: "حاوية الرحلة لا تطابق حاوية الفاتورة، أو أن الرحلة غير متاحة للربط.",
  empty_return_invoice_unavailable: "فاتورة إعادة الفارغ غير متاحة للتعديل أو الفوترة مرة أخرى.",
  duplicate_appointment_reference: "رقم مرجع الموعد مسجل مسبقاً، لا يمكن حفظه مرة أخرى.",
  empty_return_invoice_already_registered: "توجد فاتورة إعادة فارغ مسجلة لهذه الرحلة؛ لن تُضاف الفاتورة اليدوية لتجنب التكرار.",
  invalid_transport_document_pdf: "تعذر قراءة ملف PDF لمستند النقل.",
  transport_document_pdf_text_unavailable: "لا يحتوي PDF على نص قابل للقراءة. قد يكون ممسوحاً ضوئياً.",
  transport_document_pdf_page_limit: "يتجاوز PDF الحد الأقصى البالغ 20 صفحة للاستخراج.",
  unsupported_fasah_pdf: "الملف ليس تذكرة موعد فسح بالتنسيق المدعوم.",
  fasah_pdf_text_unavailable: "تعذر استخراج النص من الملف. استخدم PDF نصياً غير ممسوح ضوئياً.",
  fasah_pdf_page_limit: "الحد الأقصى لتذكرة الموعد هو 5 صفحات.",
  invalid_fasah_appointment: "تحقق من الرقم المرجعي والحقول المدخلة.",
  fasah_appointment_exists: "رقم مرجع الحجز مسجل مسبقاً.",
  fasah_pdf_reference_mismatch: "بيانات الحجز لا تطابق ملف PDF المرفق.",
  import_file_too_large: "حجم ملف Excel يجب ألا يتجاوز 3 MB.",
  import_row_limit_exceeded: "الحد الأقصى 500 صف في ملف Excel.",
  import_empty: "الملف لا يحتوي على بيانات للاستيراد.",
  invalid_import_headers: "استخدم نموذج Excel الصحيح مع إبقاء صف العناوين كما هو.",
  import_validation_failed: "لم يتم استيراد البيانات بسبب وجود صفوف غير صحيحة:",
  import_conflict: "لم يتم استيراد البيانات بسبب وجود تعارض في الصفوف:",
  truck_details_conflict: "بيانات الشاحنة مسجلة مسبقاً.",
  driver_details_conflict: "بيانات السائق مسجلة مسبقاً.",
  truck_has_active_trip: "لا يمكن تعديل الشاحنة أو حذفها لارتباطها برحلة نشطة.",
  driver_has_active_trip: "لا يمكن حذف السائق لارتباطه برحلة نشطة.",
  active_driver_required: "اختر سائقاً نشطاً.",
  driver_account_required: "أنشئ حساباً للسائق المحدد قبل تعيين رحلة له.",
  driver_account_unavailable: "السائق غير متاح أو لديه حساب بالفعل.",
  invalid_attachments: "تحقق من الملفات المرفقة وصيغها.",
  attachment_count_exceeded: "اختر 4 ملفات كحد أقصى.",
  attachment_size_exceeded: "حجم الملف الواحد لا يتجاوز 5 MB وإجمالي الملفات لا يتجاوز 8 MB.",
  attachment_type_invalid: "ارفع ملفات PDF أو JPG أو PNG فقط.",
  attachment_access_denied: "لا تملك صلاحية تنزيل هذا المرفق.",
  archive_pdf_no_files: "العمليات المحددة لا تحتوي على ملفات PDF من النوع المختار.",
  archive_pdf_too_large: "إجمالي حجم ملفات PDF المحددة يتجاوز الحد المسموح به (50 MB).",
  archive_pdf_invalid: "تعذر دمج أحد ملفات PDF المحددة لأنه غير صالح أو محمي.",
  archive_selection_limit: "يمكن دمج ملفات PDF لما يصل إلى 500 عملية في المرة الواحدة.",
  request_too_large: "حجم الطلب أكبر من الحد المسموح. قلّل حجم المرفقات.",
  invalid_request_body: "تعذر قراءة بيانات الطلب.",
  clearance_unavailable: "البيان غير متاح أو سبق استخدامه في رحلة.",
  invalid_manual_clearance_input: "تحقق من جميع حقول بيانات الفسح.",
  clearance_confirmation_required: "أكد حالة الفسح وتاريخه من مستند رسمي قبل الحفظ.",
  invalid_trip_input: "تحقق من بيانات الرحلة والوثيقة المدخلة.",
  container_details_conflict: "بيانات الحاوية المسجلة لا تطابق المقاس أو النوع المدخل.",
  clearance_has_trip: "لا يمكن تعديل بيانات فسح مرتبطة برحلة.",
  truck_unavailable: "الشاحنة غير متاحة.",
  trip_request_unavailable: "طلب الرحلة غير متاح لهذا الحساب.",
  trip_stage_unavailable: "لا يمكن تحديث مرحلة هذه الرحلة.",
  trip_already_returned: "تم تسجيل عودة الحاوية مسبقاً.",
  trip_cancel_unavailable: "لا يمكن إلغاء رحلة مكتملة أو مرتبطة بفاتورة أو لم يتم قبولها.",
  trip_cancelled: "الرحلة ملغاة ولا يمكن إتمامها.",
  last_admin_required: "لا يمكن تغيير نوع حساب آخر مدير في النظام.",
  integration_not_configured: "الربط الرسمي غير مهيأ حالياً. لم تُستخدم بيانات محاكاة.",
  origin_not_allowed: "تم رفض الطلب بسبب مصدر غير موثوق."
};
const IMPORT_ROW_ERRORS = {
  invalid_row: "بيانات ناقصة أو غير صحيحة.",
  duplicate_in_file: "تكرار بيانات داخل الملف.",
  already_exists: "مسجل مسبقاً في النظام.",
  driver_not_found: "رقم جوال السائق غير موجود أو الحساب غير نشط.",
  truck_not_found: "رقم لوحة الشاحنة غير موجود أو غير متاح."
};

async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {});
  headers.set("Accept", "application/json");
  if (options.body !== undefined) headers.set("Content-Type", "application/json");
  const response = await fetch(path, {
    ...options,
    headers,
    credentials: "same-origin",
    body: options.body === undefined ? undefined : JSON.stringify(options.body)
  });
  if (response.status === 204) return null;

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const baseMessage = API_ERRORS[payload.error] || payload.message || `تعذر إكمال الطلب (${response.status}).`;
    const details = Array.isArray(payload.details) ? payload.details.slice(0, 8).map(detail => {
      if (typeof detail === "string") return detail;
      const reason = IMPORT_ROW_ERRORS[detail.code] || "بيانات الصف غير صالحة.";
      return detail.row ? `صف ${detail.row}: ${reason}` : reason;
    }).join("، ") : "";
    const moreDetails = Array.isArray(payload.details) && payload.details.length > 8 ? " ..." : "";
    const message = [baseMessage, details, moreDetails].filter(Boolean).join(" ");
    const error = new Error(message);
    error.status = response.status;
    error.code = payload.error;
    throw error;
  }
  return payload;
}

async function encodeSelectedAttachments(input) {
  const files = Array.from(input.files || []);
  if (files.length > 4) throw new Error(translateText("اختر 4 ملفات كحد أقصى."));

  let totalSize = 0;
  const allowedTypes = new Map([
    [".pdf", "application/pdf"],
    [".jpg", "image/jpeg"],
    [".jpeg", "image/jpeg"],
    [".png", "image/png"]
  ]);
  const attachments = [];
  for (const file of files) {
    if (file.size > 5 * 1024 * 1024) throw new Error(translateText("حجم الملف الواحد لا يتجاوز 5 MB."));
    totalSize += file.size;
    if (totalSize > 8 * 1024 * 1024) throw new Error(translateText("إجمالي المرفقات لا يتجاوز 8 MB."));

    const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    const expectedType = allowedTypes.get(extension);
    if (!expectedType || (file.type && file.type !== expectedType)) {
      throw new Error(translateText("ارفع ملفات PDF أو JPG أو PNG فقط."));
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    let binary = "";
    for (let offset = 0; offset < bytes.length; offset += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
    }
    attachments.push({ name: file.name, type: expectedType, data: btoa(binary) });
  }
  return attachments;
}

function renderAttachmentLinks(attachments, label = "المرفقات المحفوظة") {
  if (!Array.isArray(attachments) || !attachments.length) return "";
  return `<div class="attachment-list"><strong>${translateText(label)}</strong>${attachments.map(file =>
    `<a href="/api/attachments/${encodeURIComponent(file.id)}" download>${translateText("تنزيل")} ${escapeHtml(file.name)} (${Math.ceil(file.size / 1024)} KB)</a>`
  ).join("")}</div>`;
}

async function refreshServerState() {
  state = await apiRequest("/api/app-state");
  trackingLastUpdatedAt = new Date();
  renderDashboard();
  renderFasahResults($("#fasah-query").value);
  renderFasahAppointments();
  populateEmptyReturnCustomerOptions();
  renderEmptyReturnInvoices();
  renderFleet();
  renderDrivers();
  populateTruckDriverOptions();
  populateIssueOptions($("#issue-clearance").value);
  renderDomesticTrips();
  populateDomesticOptions();
  renderTariffs();
  renderCompanies();
  renderInvoices();
  populateInvoiceWizardCustomers();
  if (invoiceWizardMode === "trips" && $("#invoice-wizard-customer")?.value) {
    renderUnbilledTripsForCustomer($("#invoice-wizard-customer").value);
  }
  populateCustomerDatalist();
  renderTripTracking();
  renderTripExpenses();
  renderArchive($("#archive-query").value);
  renderReports();
  renderAnalytics();
  if (currentAccount?.role === "ADMIN") renderAccounts();
  if (currentAccount?.role === "DRIVER") renderDriverDashboard();
  await renderIntegrationHealth();
}

async function renderIntegrationHealth() {
  try {
    const integrations = await apiRequest("/api/integrations");
    for (const [provider, info] of Object.entries(integrations)) {
      const topItem = $(`[data-integration="${provider}"]`);
      const row = $(`[data-integration-row="${provider}"]`);
      const connected = info.status === "CONNECTED";
      const dot = topItem?.querySelector(".health-dot");
      if (dot) dot.className = `health-dot ${connected ? "good" : "warning"}`;
      const status = row?.querySelector("[data-integration-status]");
      if (status) {
        status.textContent = connected ? "متصل" : "غير مربوط";
        status.className = `status-pill ${connected ? "status-connected" : "status-pending"}`;
      }
    }
  } catch (error) {
    console.error("تعذر التحقق من حالة المنصات.", error);
    $$("[data-integration-status]").forEach(status => {
      status.textContent = "تعذر التحقق";
      status.className = "status-pill status-maintenance";
    });
  }
}

function showAuthMessage(message, isError = true) {
  const element = $("#auth-message");
  element.textContent = message;
  element.classList.remove("hidden", "success");
  if (!isError) element.classList.add("success");
}

function hideAuthMessage() {
  $("#auth-message").classList.add("hidden");
}

function showAuthScreen(setupRequired) {
  currentAccount = null;
  $("#admin-app").classList.add("hidden");
  $("#driver-app").classList.add("hidden");
  $("#auth-screen").classList.remove("hidden");
  hideAuthMessage();
  $("#auth-setup-panel").classList.toggle("hidden", !setupRequired);
  $("#auth-login-panel").classList.toggle("hidden", setupRequired);
}

async function showApplication(account) {
  currentAccount = account;
  await refreshServerState();
  $("#auth-screen").classList.add("hidden");
  if (account.role === "ADMIN") {
    $("#driver-app").classList.add("hidden");
    $("#admin-app").classList.remove("hidden");
    $("#admin-accounts-link").classList.remove("hidden");
    $("#current-user-name").textContent = account.username;
    $("#current-user-role").textContent = "مدير النظام";
    renderAccounts();
    switchView("dashboard");
    return;
  }
  const driver = driverById(account.driverId);
  if (!driver || driver.deletedAt || !driver.isActive) {
    showAuthScreen(false);
    showAuthMessage("حساب السائق غير نشط. يرجى التواصل مع الإدارة.");
    return;
  }
  $("#admin-app").classList.add("hidden");
  $("#driver-app").classList.remove("hidden");
  $("#driver-user-name").textContent = account.username;
  $("#driver-display-name").textContent = driver.name;
  activeDriverTab = state.docs.some(doc => doc.driverId === driver.id && doc.requestStatus === "PENDING") ? "requests" : "trips";
  renderDriverDashboard();
}

async function restoreSessionOrShowLogin() {
  try {
    const { user } = await apiRequest("/api/auth/session");
    await showApplication(user);
  } catch (error) {
    if (error.status !== 401) {
      showAuthScreen(false);
      showAuthMessage("تعذر الاتصال بالخادم. تحقق من اتصال الشبكة ثم أعد المحاولة.");
      return;
    }
    try {
      const { setupRequired } = await apiRequest("/api/auth/setup-status");
      showAuthScreen(setupRequired);
    } catch (setupError) {
      console.error("تعذر التحقق من إعداد النظام.", setupError);
      showAuthScreen(false);
      showAuthMessage("تعذر الاتصال بالخادم. تحقق من اتصال الشبكة ثم أعد المحاولة.");
    }
  }
}

async function setupFirstAdmin(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = Object.fromEntries(new FormData(form).entries());
  const username = normalizedUsername(values.username);
  if (username.length < 3) return showAuthMessage("اسم المستخدم يجب أن يتكون من ٣ أحرف على الأقل.");
  if (state.accounts.some(account => normalizedUsername(account.username) === username && !account.deletedAt)) {
    return showAuthMessage("اسم المستخدم مستخدم بالفعل.");
  }
  if (values.password.length < 12) return showAuthMessage("كلمة المرور يجب ألا تقل عن ١٢ حرفاً.");
  if (values.password !== values.passwordConfirm) return showAuthMessage("كلمتا المرور غير متطابقتين.");
  try {
    const { user } = await apiRequest("/api/auth/setup", {
      method: "POST",
      body: { username, password: values.password }
    });
    form.reset();
    await showApplication(user);
  } catch (error) {
    showAuthMessage(error.message);
  }
}

async function login(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = Object.fromEntries(new FormData(form).entries());
  try {
    const { user } = await apiRequest("/api/auth/login", {
      method: "POST",
      body: { username: normalizedUsername(values.username), password: values.password }
    });
    form.reset();
    await showApplication(user);
  } catch (error) {
    showAuthMessage(error.message);
  }
}

async function logout() {
  try {
    await apiRequest("/api/auth/logout", { method: "POST" });
  } catch (error) {
    if (error.status !== 401) console.error("تعذر إنهاء جلسة المستخدم.", error);
  }
  state = { trucks: [], drivers: [], clearances: [], docs: [], accounts: [], emptyReturnInvoices: [] };
  editingAccountId = null;
  $("#account-form").reset();
  setAccountFormMode(false);
  try {
    const { setupRequired } = await apiRequest("/api/auth/setup-status");
    showAuthScreen(setupRequired);
  } catch (error) {
    showAuthScreen(false);
    showAuthMessage(error.message);
  }
}

function returnState(doc) {
  if (doc.cancelledAt) return "cancelled";
  if (doc.returnedAt) return "returned";
  if (!doc.returnDueAt) return "active";
  const days = Math.ceil((new Date(`${doc.returnDueAt}T23:59:59`) - new Date()) / 86400000);
  if (days < 0) return "overdue";
  if (days <= 2) return "soon";
  return "active";
}

function returnLabel(doc) {
  const value = returnState(doc);
  if (value === "returned") return { text: `تمت الإعادة ${formatDate(doc.returnedAt)}${doc.eir ? ` · ${doc.eir}` : ""}`, className: "return-done" };
  if (value === "overdue") return { text: `متأخرة · الاستحقاق ${formatDate(doc.returnDueAt)}`, className: "return-late" };
  if (value === "soon") return { text: `تقترب المهلة · ${formatDate(doc.returnDueAt)}`, className: "return-soon" };
  return { text: `ضمن المهلة · ${formatDate(doc.returnDueAt)}`, className: "" };
}

function truckStatusPill(status) {
  const item = TRUCK_STATUSES[status] || TRUCK_STATUSES.INACTIVE;
  return `<span class="status-pill ${item.className}">${item.label}</span>`;
}

function clearanceStatusPill(status) {
  const item = CLEARANCE_LABELS[status] || CLEARANCE_LABELS.PENDING;
  return `<span class="status-pill ${item.className}">${translateText(item.text)}</span>`;
}

function documentStatus(doc) {
  if (doc.tripType === "DOMESTIC") {
    if (doc.requestStatus === "DRAFT") {
      return { text: translateText("محفوظة دون إرسال"), className: "status-pending" };
    }
    if (doc.requestStatus === "CANCELLED") return { text: translateText("ملغاة"), className: "status-neutral" };
    if (doc.returnedAt) return { text: translateText("مكتملة"), className: "status-issued" };
    if (doc.acceptedAt) return { text: translateText("قيد التنفيذ"), className: "status-on-trip" };
    return { text: translateText("مرسل للسائق"), className: "status-pending" };
  }
  if (doc.requestStatus === "DRAFT") {
    return { text: translateText("محفوظة دون إرسال"), className: "status-pending" };
  }
  if (doc.status === "DRAFT") return { text: translateText("مسودة داخلية — غير صادرة"), className: "status-pending" };
  if (doc.status === "FAILED") return { text: translateText("تعذر الإصدار الرسمي"), className: "status-maintenance" };
  if (doc.status === "CANCELLED") return { text: translateText("ملغاة"), className: "status-neutral" };
  if (doc.source === "MANUAL_ENTRY") {
    const tripStatus = doc.returnedAt ? "مكتملة"
      : doc.requestStatus === "PENDING" ? "بانتظار قبول السائق"
        : doc.acceptedAt ? "قيد التنفيذ" : "";
    return {
      text: [translateText("مدخل يدوياً"), tripStatus && translateText(tripStatus)].filter(Boolean).join(" · "),
      className: "status-issued"
    };
  }
  if (doc.requestStatus === "PENDING") return { text: translateText("بانتظار قبول السائق"), className: "status-pending" };
  if (doc.returnedAt) return { text: translateText("مكتملة"), className: "status-issued" };
  if (doc.acceptedAt) return { text: translateText("قيد التنفيذ"), className: "status-on-trip" };
  return { text: translateText("صادرة"), className: "status-issued" };
}

function documentLabel(doc) {
  return doc.documentNumber || "مسودة";
}

function showDriverTab(tab) {
  activeDriverTab = ["trips", "expenses"].includes(tab) ? tab : "requests";
  $("#driver-requests-panel").classList.toggle("active", activeDriverTab === "requests");
  $("#driver-trips-panel").classList.toggle("active", activeDriverTab === "trips");
  $("#driver-expenses-panel").classList.toggle("active", activeDriverTab === "expenses");
  $$(".driver-tab-button").forEach(button => button.classList.toggle("active", button.dataset.driverTab === activeDriverTab));
}

function switchView(name) {
  const view = $(`#view-${name}`);
  if (!view) return;
  $$(".view").forEach(item => item.classList.toggle("active", item === view));
  $$(".nav-link").forEach(item => item.classList.toggle("active", item.dataset.view === name));
  const titles = {
    dashboard: "لوحة التحكم",
    fasah: "استعلام الفسح",
    "empty-returns": "تذاكر وفواتير إعادة الفارغ",
    issue: "إصدار وثيقة نقل",
    domestic: "النقل خارج الميناء",
    tariffs: "أسعار وتعريفة الشركات",
    invoices: "الفواتير وحسابات الشركات",
    fleet: "الأسطول والسائقون",
    tracking: "تتبع الرحلات",
    expenses: "تكاليف الرحلات",
    archive: "أرشيف الوثائق",
    reports: "سجل العمليات",
    analytics: "تحليل البيانات",
    "pdf-tools": "دمج وتقسيم ملفات PDF",
    companies: "معلومات الشركات",
    accounts: "حسابات المستخدمين"
  };
  $("#page-title").textContent = translateText(titles[name] || "الرئيسية");
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (name === "dashboard") renderDashboard();
  if (name === "fasah") renderFasahResults($("#fasah-query").value);
  if (name === "empty-returns") renderEmptyReturnInvoices();
  if (name === "issue") populateIssueOptions();
  if (name === "domestic") { renderDomesticTrips(); populateDomesticOptions(); }
  if (name === "tariffs") renderTariffs();
  if (name === "companies") renderCompanies();
  if (name === "invoices") { renderInvoices(); populateInvoiceWizardCustomers(); }
  if (name === "fleet") { renderFleet(); renderDrivers(); }
  if (name === "tracking") renderTripTracking();
  if (name === "expenses") renderTripExpenses();
  if (name === "archive") renderArchive($("#archive-query").value);
  if (name === "reports") renderReports();
  if (name === "analytics") renderAnalytics();
  if (name === "accounts") renderAccounts();
}

let newTransportDialogReturnFocus = null;

function openNewTransportDialog(trigger) {
  const dialog = $("#new-transport-dialog");
  if (dialog.open) return;
  newTransportDialogReturnFocus = trigger;
  dialog.showModal();
  $("#new-port-transport").focus();
}

function closeNewTransportDialog() {
  const dialog = $("#new-transport-dialog");
  if (!dialog.open) return;
  dialog.close();
}

function renderDashboard() {
  $("#stat-trucks").textContent = state.trucks.filter(truck => !truck.deletedAt && truck.status !== "INACTIVE").length;
  $("#stat-documents").textContent = state.docs.filter(doc => doc.status === "ISSUED").length;
  $("#stat-clearances").textContent = state.clearances.filter(item => item.status === "CLEARED" && item.clearedAt === dateOnly()).length;
  $("#stat-ports").textContent = state.trucks.filter(truck => truck.status === "ON_TRIP").length;
  const rows = [...state.docs].sort((a, b) => b.issuedAt.localeCompare(a.issuedAt)).slice(0, 5);
  $("#recent-operations").innerHTML = rows.length ? rows.map(doc => `
    <tr>
      <td><span class="doc-number">${escapeHtml(documentLabel(doc))}</span></td>
      <td>${escapeHtml(doc.containerNumber)}</td>
      <td>${escapeHtml(doc.customerName)}</td>
      <td>${escapeHtml(doc.port)}</td>
      <td><span class="status-pill ${documentStatus(doc).className}">${documentStatus(doc).text}</span></td>
      <td><div class="mini-actions"><button class="icon-button" title="عرض / طباعة الوثيقة" data-action="pdf" data-id="${escapeHtml(doc.id)}">PDF</button><button class="icon-button" title="عرض في الأرشيف" data-action="archive" data-id="${escapeHtml(doc.id)}">↗</button></div></td>
    </tr>`).join("") : `<tr><td colspan="6" class="empty-row">لا توجد عمليات بعد. ابدأ بالاستعلام عن بيان.</td></tr>`;
}

function renderAnalyticsBarList(elementId, rows, formatValue) {
  const container = $(`#${elementId}`);
  if (!container) return;
  if (!rows.length) {
    container.innerHTML = `<p class="analytics-empty">${translateText("لا توجد بيانات كافية للتحليل.")}</p>`;
    return;
  }

  const maxValue = Math.max(...rows.map(row => Number(row.value) || 0));
  container.innerHTML = rows.map(row => {
    const value = Number(row.value) || 0;
    const width = maxValue > 0 ? Math.max(value > 0 ? 4 : 0, value / maxValue * 100) : 0;
    return `
      <div class="analytics-bar-row">
        <div class="analytics-bar-label"><strong>${escapeHtml(row.label)}</strong>${row.meta ? `<small>${escapeHtml(row.meta)}</small>` : ""}</div>
        <div class="analytics-bar-track" role="img" aria-label="${escapeHtml(row.label)}: ${escapeHtml(formatValue(value))}">
          <span style="width: ${width.toFixed(1)}%"></span>
        </div>
        <strong class="analytics-bar-value">${escapeHtml(formatValue(value))}</strong>
      </div>`;
  }).join("");
}

function renderAnalytics() {
  const docs = (state.docs || []).filter(doc =>
    !doc.cancelledAt && doc.status !== "CANCELLED" && doc.status !== "FAILED"
  );
  const invoices = state.invoices || [];
  const activeInvoices = invoices.filter(invoice => invoice.status === "ISSUED" || invoice.status === "PAID");
  const operationValue = docs.reduce((sum, doc) => sum + Number(doc.clientRate || 0), 0);
  const invoiceValue = activeInvoices.reduce((sum, invoice) => sum + Number(invoice.totalAmount || 0), 0);
  const outstandingValue = invoices
    .filter(invoice => invoice.status === "ISSUED")
    .reduce((sum, invoice) => sum + Number(invoice.totalAmount || 0), 0);
  const formatCurrency = value => `${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س`;
  const formatCount = value => Math.round(value).toLocaleString("en-US");

  $("#analytics-operation-count").textContent = docs.length.toLocaleString("en-US");
  $("#analytics-operation-value").textContent = operationValue.toLocaleString("en-US", { minimumFractionDigits: 2 });
  $("#analytics-invoice-value").textContent = invoiceValue.toLocaleString("en-US", { minimumFractionDigits: 2 });
  $("#analytics-outstanding-value").textContent = outstandingValue.toLocaleString("en-US", { minimumFractionDigits: 2 });

  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);
  const monthRows = Array.from({ length: 6 }, (_, index) => {
    const month = new Date(monthStart);
    month.setMonth(monthStart.getMonth() - (5 - index));
    return {
      key: `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}`,
      label: new Intl.DateTimeFormat(language === "en" ? "en-US" : "ar-SA", {
        month: "short",
        year: "numeric",
        calendar: "gregory"
      }).format(month),
      value: 0
    };
  });
  const monthRowsByKey = new Map(monthRows.map(row => [row.key, row]));
  docs.forEach(doc => {
    const date = new Date(doc.issuedAt);
    if (Number.isNaN(date.getTime())) return;
    const row = monthRowsByKey.get(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`);
    if (row) row.value += 1;
  });
  renderAnalyticsBarList("analytics-monthly", monthRows, formatCount);

  const customers = new Map();
  docs.forEach(doc => {
    const name = doc.customerName || translateText("غير محدد");
    const customer = customers.get(name) || { name, count: 0, value: 0 };
    customer.count += 1;
    customer.value += Number(doc.clientRate || 0);
    customers.set(name, customer);
  });
  const customerRows = Array.from(customers.values())
    .sort((a, b) => b.count - a.count || b.value - a.value)
    .slice(0, 5)
    .map(customer => ({
      label: customer.name,
      value: customer.count,
      meta: `${formatCurrency(customer.value)} ${translateText("قيمة تعريفة العمليات")}`
    }));
  renderAnalyticsBarList("analytics-customers", customerRows, formatCount);

  const invoiceStatusRows = [
    { status: "ISSUED", label: "صادرة" },
    { status: "PAID", label: "مسددة" },
    { status: "CANCELLED", label: "ملغاة" }
  ].map(item => {
    const statusInvoices = invoices.filter(invoice => invoice.status === item.status);
    return {
      label: translateText(item.label),
      value: statusInvoices.reduce((sum, invoice) => sum + Number(invoice.totalAmount || 0), 0),
      meta: `${statusInvoices.length.toLocaleString("en-US")} ${translateText("فاتورة")}`
    };
  });
  renderAnalyticsBarList("analytics-invoices", invoiceStatusRows, formatCurrency);

  const domesticCount = docs.filter(doc => doc.tripType === "DOMESTIC").length;
  const typeRows = [
    { label: translateText("نقل داخلي"), value: domesticCount },
    { label: translateText("نقل ميناء"), value: docs.length - domesticCount }
  ];
  renderAnalyticsBarList("analytics-types", typeRows, value => `${formatCount(value)} ${translateText("عملية")}`);
}

function renderFasahAppointmentCard(appointment) {
  const details = [
    ["الرقم المرجعي للحجز", appointment.bookingReferenceNumber],
    ["رقم تذكرة المشغل", appointment.operatorTicketNumber],
    ["المنطقة / البوابة", appointment.zoneGateName],
    ["اسم مشغل الميناء", appointment.portContractorName],
    ["رقم مشغل الميناء", appointment.portContractorId],
    ["الميناء", appointment.portName],
    ["تاريخ الموعد", appointment.appointmentDate],
    ["وقت الموعد", appointment.appointmentTime],
    ["رقم لوحة المركبة", appointment.vehiclePlateNumber],
    ["نوع لوحة المركبة", appointment.vehiclePlateType],
    ["اللون", appointment.vehicleColor],
    ["رقم تتبع المركبة", appointment.vehicleRefId],
    ["الرقم التسلسلي للمركبة", appointment.vehicleSerialId],
    ["طراز المركبة", appointment.vehicleModel],
    ["اسم السائق", appointment.driverName],
    ["رقم جوال السائق", appointment.driverMobileNumber],
    ["رقم رخصة السائق", appointment.driverLicenseNumber],
    ["موقع الدخول داخل الميناء", appointment.entryLocation],
    ["بوليصة الدخول", appointment.entryBlNumber],
    ["بيان الدخول", appointment.entryDeclarationNumber],
    ["حاوية الدخول", appointment.entryContainerNumber],
    ["بضاعة الدخول / الغرض", appointment.entryCargoType],
    ["الرقم التسلسلي للدخول", appointment.entrySerialNumber],
    ["موقع الخروج داخل الميناء", appointment.exitLocation],
    ["بوليصة الخروج", appointment.exitBlNumber],
    ["بيان الخروج", appointment.exitDeclarationNumber],
    ["حاوية الخروج", appointment.exitContainerNumber],
    ["بضاعة الخروج / الغرض", appointment.exitCargoType],
    ["الرقم التسلسلي للخروج", appointment.exitSerialNumber]
  ].filter(([, value]) => value);
  return `<article class="result-card">
    <div class="result-card-head"><div><h3>${translateText("موعد فسح")}: ${escapeHtml(appointment.bookingReferenceNumber)}</h3><p>${escapeHtml(appointment.portName || "—")} · ${formatDate(appointment.appointmentDate)}</p></div><span class="status-pill status-neutral">${translateText("موعد محفوظ")}</span></div>
    <div class="result-details">${details.map(([label, value]) => `<div class="detail-item"><small>${translateText(label)}</small><strong>${escapeHtml(value)}</strong></div>`).join("")}</div>
    ${renderAttachmentLinks(appointment.attachments, "ملف PDF الأصلي")}
    <div class="result-card-actions"><button class="button button-primary" data-action="use-fasah-appointment" data-id="${escapeHtml(appointment.id)}">${translateText("استخدام بيانات الموعد للرحلة")}</button></div>
  </article>`;
}

function renderFasahAppointments() {
  const query = $("#fasah-query").value.trim().toLocaleLowerCase("en");
  const appointments = (state.fasahAppointments || []).filter(appointment =>
    !query || Object.values(appointment).some(value =>
      typeof value === "string" && value.toLocaleLowerCase("en").includes(query)
    )
  );
  $("#fasah-appointment-count").textContent = appointments.length;
  $("#fasah-appointment-rows").innerHTML = appointments.length ? appointments.map(appointment => `
    <tr>
      <td>${escapeHtml(appointment.bookingReferenceNumber)}</td>
      <td>${escapeHtml(appointment.portName || "—")}<br>${formatDate(appointment.appointmentDate)} ${escapeHtml(appointment.appointmentTime || "")}</td>
      <td>${escapeHtml(appointment.vehiclePlateNumber || "—")}<br>${escapeHtml(appointment.vehicleModel || "—")}</td>
      <td>${escapeHtml(appointment.driverName || "—")}<br>${escapeHtml(appointment.driverMobileNumber || "—")}</td>
      <td>البيان: ${escapeHtml(appointment.exitDeclarationNumber || "—")}<br>الحاوية: ${escapeHtml(appointment.exitContainerNumber || "—")}</td>
      <td>${escapeHtml(appointment.exitBlNumber || "—")}<br>${escapeHtml(appointment.exitCargoType || "—")}</td>
      <td>${renderAttachmentLinks(appointment.attachments, "ملف PDF الأصلي") || "—"}</td>
      <td><div class="row-actions"><button class="edit-account-button" type="button" data-action="edit-fasah-appointment" data-id="${escapeHtml(appointment.id)}" aria-label="${translateText("تعديل")} ${translateText("موعد فسح")} ${escapeHtml(appointment.bookingReferenceNumber)}">${translateText("تعديل")}</button><button class="delete-button" type="button" data-action="delete-fasah-appointment" data-id="${escapeHtml(appointment.id)}" aria-label="${translateText("حذف")} ${translateText("موعد فسح")} ${escapeHtml(appointment.bookingReferenceNumber)}">${translateText("حذف")}</button></div></td>
    </tr>`).join("") : `<tr><td colspan="8" class="empty-row">${translateText(query ? "لم يُعثر على مواعيد فسح مطابقة." : "لا توجد مواعيد فسح محفوظة.")}</td></tr>`;
}

function normalizedContainerNumber(value) {
  return String(value || "").replace(/\s+/g, "").toLocaleUpperCase("en");
}

function populateEmptyReturnCustomerOptions(selectedId = "") {
  const select = $("#empty-return-customer-select");
  if (!select) return;
  const previousId = selectedId || select.value;
  const customers = [...(state.customers || [])]
    .filter(customer => customer.id && customer.name)
    .sort((a, b) => a.name.localeCompare(b.name, "ar"));
  select.innerHTML = `<option value="">${translateText("اختر الشركة من معلومات الشركات")}</option>` +
    customers.map(customer =>
      `<option value="${escapeHtml(customer.id)}">${escapeHtml(customer.name)}</option>`
    ).join("");
  select.value = customers.some(customer => customer.id === previousId) ? previousId : "";
}

function emptyReturnInvoiceMismatch(fields) {
  const appointmentReference = String(fields.appointmentReferenceNumber || "").trim().toLocaleUpperCase("en");
  const invoiceReference = String(fields.invoiceAppointmentReference || "").trim().toLocaleUpperCase("en");
  return Boolean(appointmentReference && invoiceReference && appointmentReference !== invoiceReference);
}

function emptyReturnContainersMatch(fields) {
  const appointmentContainer = normalizedContainerNumber(fields.appointmentContainerNumber);
  const invoiceContainer = normalizedContainerNumber(fields.invoiceContainerNumber);
  return Boolean(appointmentContainer && invoiceContainer && appointmentContainer === invoiceContainer);
}

function emptyReturnMatchingTrips(containerNumber, customerId = "") {
  const normalized = normalizedContainerNumber(containerNumber);
  if (!normalized) return [];
  return state.docs.filter(trip =>
    trip.tripType === "PORT" &&
    trip.billingStatus === "UNBILLED" &&
    !trip.cancelledAt &&
    (!customerId || trip.customerId === customerId) &&
    normalizedContainerNumber(trip.containerNumber) === normalized
  );
}

function populateEmptyReturnTripOptions(containerNumber, selectedId = "", containersMatch = true, customerId = "") {
  const select = $("#empty-return-trip-select");
  if (!select) return;
  const trips = containersMatch ? emptyReturnMatchingTrips(containerNumber, customerId) : [];
  select.innerHTML = `<option value="">${translateText("حفظ دون ربط برحلة")}</option>` +
    trips.map(trip => {
      const label = `${trip.customerName || "—"} · ${trip.declarationNumber || trip.documentNumber || trip.tripId}`;
      return `<option value="${escapeHtml(trip.tripId)}">${escapeHtml(label)}</option>`;
    }).join("");
  select.value = trips.some(trip => trip.tripId === selectedId) ? selectedId : "";
  select.disabled = !containersMatch || trips.length === 0;
  select.setAttribute("aria-label", translateText("ربط برحلة غير مفوترة"));
}

function updateEmptyReturnMismatchNotice() {
  const form = $("#empty-return-review-form");
  const fields = Object.fromEntries(new FormData(form).entries());
  const notice = $("#empty-return-mismatch");
  const containersMatch = emptyReturnContainersMatch(fields);
  const referenceMismatch = emptyReturnInvoiceMismatch(fields);
  const mismatch = !containersMatch || referenceMismatch;
  notice.classList.toggle("hidden", !mismatch);
  notice.textContent = !containersMatch
    ? translateText("يجب أن يتطابق رقم الحاوية في فاتورة إعادة الفارغ مع رقم الحاوية في تذكرة الموعد قبل الحفظ أو الربط.")
    : referenceMismatch
      ? `${translateText("بيانات الموعد والفاتورة غير متطابقة")}: ${translateText("مرجع الموعد مختلف في المستندين؛ تحقق منه قبل الحفظ. لا يتم الربط تلقائياً.")}`
      : "";
  $("#empty-return-save-button").disabled = !containersMatch;
  populateEmptyReturnTripOptions(
    fields.invoiceContainerNumber,
    $("#empty-return-trip-select").value,
    containersMatch,
    fields.customerId
  );
}

function updateEmptyReturnCustomerFromContainer(force = false) {
  const form = $("#empty-return-review-form");
  const customerSelect = form.elements.namedItem("customerId");
  const containerNumber = normalizedContainerNumber(form.elements.namedItem("invoiceContainerNumber").value);
  const matchingTrip = state.docs.find(trip =>
    containerNumber && normalizedContainerNumber(trip.containerNumber) === containerNumber && trip.customerName
  );
  const nextCustomerId = matchingTrip?.customerId ||
    state.customers.find(customer => customer.name === matchingTrip?.customerName)?.id || "";
  if (force || !customerSelect.value || customerSelect.value === emptyReturnAutoCustomerId) {
    customerSelect.value = nextCustomerId;
  }
  emptyReturnAutoCustomerId = nextCustomerId;
}

function updateEmptyReturnCustomerFromTrip() {
  const tripId = $("#empty-return-trip-select").value;
  const trip = state.docs.find(item => item.tripId === tripId);
  const customerId = trip?.customerId ||
    state.customers.find(customer => customer.name === trip?.customerName)?.id || "";
  if (customerId) {
    $("#empty-return-review-form").elements.namedItem("customerId").value = customerId;
    emptyReturnAutoCustomerId = customerId;
    updateEmptyReturnMismatchNotice();
  } else {
    updateEmptyReturnCustomerFromContainer(true);
  }
}

function updateEmptyReturnDriverFromPhone() {
  const form = $("#empty-return-review-form");
  const phoneInput = form.elements.namedItem("appointmentDriverMobileNumber");
  const driverNameInput = form.elements.namedItem("appointmentDriverName");
  const normalizedPhone = normalizePhoneNumber(phoneInput.value);
  if (/^9665\d{8}$/.test(normalizedPhone)) phoneInput.value = normalizedPhone;
  const matches = state.drivers.filter(driver =>
    !driver.deletedAt && driver.isActive && normalizePhoneNumber(driver.phone) === normalizedPhone
  );
  if (matches.length === 1) {
    driverNameInput.value = matches[0].name;
    emptyReturnAutoDriverName = matches[0].name;
  } else {
    if (driverNameInput.value === emptyReturnAutoDriverName) driverNameInput.value = "";
    emptyReturnAutoDriverName = "";
  }
}

function renderEmptyReturnInvoices() {
  const tbody = $("#empty-return-rows");
  if (!tbody) return;
  const invoices = state.emptyReturnInvoices || [];
  $("#empty-return-count").textContent = invoices.length;
  tbody.innerHTML = invoices.length ? invoices.map(invoice => {
    const linkedTrip = state.docs.find(trip => trip.tripId === invoice.tripId);
    const matchingTrips = emptyReturnMatchingTrips(invoice.invoiceContainerNumber, invoice.customerId);
    const isBilled = Boolean(invoice.tripInvoiceNumber);
    const tripLabel = isBilled
      ? `${translateText("مفوترة")}: ${escapeHtml(invoice.tripInvoiceNumber)}`
      : invoice.tripId
        ? `${translateText("مرتبطة برحلة")}: ${escapeHtml(linkedTrip?.declarationNumber || linkedTrip?.documentNumber || invoice.tripId)}`
        : translateText("غير مرتبطة");
    const options = matchingTrips.map(trip =>
      `<option value="${escapeHtml(trip.tripId)}" ${trip.tripId === invoice.tripId ? "selected" : ""}>${escapeHtml(`${trip.customerName || "—"} · ${trip.declarationNumber || trip.documentNumber || trip.tripId}`)}</option>`
    ).join("");
    const currentTripOption = invoice.tripId && !matchingTrips.some(trip => trip.tripId === invoice.tripId)
      ? `<option value="${escapeHtml(invoice.tripId)}" selected>${escapeHtml(linkedTrip?.declarationNumber || linkedTrip?.documentNumber || invoice.tripId)}</option>`
      : "";
    return `<tr>
      <td>${escapeHtml(invoice.appointmentReferenceNumber)}</td>
      <td>${escapeHtml(invoice.appointmentContainerNumber || "—")}</td>
      <td>${escapeHtml(invoice.invoiceNumber)}${invoice.invoiceAppointmentReference ? `<br><small>${escapeHtml(invoice.invoiceAppointmentReference)}</small>` : ""}</td>
      <td>${formatCurrency(invoice.invoiceSubtotal)}</td>
      <td>${escapeHtml(invoice.customerName || "—")}<br><small>${tripLabel}</small></td>
      <td>${renderAttachmentLinks(invoice.attachments, "مرفقات إعادة الفارغ") || "—"}</td>
      <td><div class="row-actions"><select class="empty-return-link-select" data-id="${escapeHtml(invoice.id)}" ${isBilled ? "disabled" : ""} aria-label="${translateText("ربط الرحلة")} ${escapeHtml(invoice.invoiceNumber)}"><option value="">${translateText("غير مرتبطة")}</option>${currentTripOption}${options}</select><button class="edit-account-button" type="button" data-action="link-empty-return-trip" data-id="${escapeHtml(invoice.id)}" ${isBilled ? "disabled" : ""}>${translateText("حفظ الربط")}</button></div></td>
      <td><div class="row-actions"><button class="edit-account-button" type="button" data-action="edit-empty-return-invoice" data-id="${escapeHtml(invoice.id)}" ${isBilled ? `disabled title="${translateText("لا يمكن تعديل أو حذف فاتورة إعادة الفارغ بعد فوترة الرحلة.")}"` : ""}>${translateText("تعديل")}</button><button class="delete-button" type="button" data-action="delete-empty-return-invoice" data-id="${escapeHtml(invoice.id)}" ${isBilled ? `disabled title="${translateText("لا يمكن تعديل أو حذف فاتورة إعادة الفارغ بعد فوترة الرحلة.")}"` : ""}>${translateText("حذف")}</button></div></td>
    </tr>`;
  }).join("") : `<tr><td colspan="8" class="empty-row">${translateText("لا توجد مواعيد وفواتير إعادة فارغ محفوظة.")}</td></tr>`;
}

function beginEmptyReturnInvoiceEdit(id) {
  const invoice = (state.emptyReturnInvoices || []).find(item => item.id === id);
  if (!invoice) return showToast("تعذر العثور على سجل إعادة الفارغ.", true);
  if (invoice.tripInvoiceNumber) {
    return showToast("لا يمكن تعديل أو حذف فاتورة إعادة الفارغ بعد فوترة الرحلة.", true);
  }

  editingEmptyReturnInvoiceId = invoice.id;
  const form = $("#empty-return-review-form");
  populateEmptyReturnCustomerOptions();
  const values = {
    appointmentReferenceNumber: invoice.appointmentReferenceNumber,
    appointmentContainerNumber: invoice.appointmentContainerNumber,
    appointmentDate: invoice.appointmentDate,
    appointmentTime: invoice.appointmentTime,
    appointmentPortName: invoice.appointmentPortName,
    appointmentZoneGateName: invoice.appointmentZoneGateName,
    appointmentVehiclePlateNumber: invoice.appointmentVehiclePlateNumber,
    appointmentDriverName: invoice.appointmentDriverName,
    appointmentDriverMobileNumber: invoice.appointmentDriverMobileNumber,
    customerId: invoice.customerId,
    invoiceNumber: invoice.invoiceNumber,
    internalInvoiceNumber: invoice.internalInvoiceNumber,
    invoiceAppointmentReference: invoice.invoiceAppointmentReference,
    invoiceContainerNumber: invoice.invoiceContainerNumber,
    paymentDate: invoice.paymentDate,
    paymentDeadline: invoice.paymentDeadline,
    invoiceCostAmount: invoice.invoiceSubtotal,
    tripId: invoice.tripId
  };
  for (const [name, value] of Object.entries(values)) {
    const input = form.elements.namedItem(name);
    if (input) input.value = value || "";
  }
  populateEmptyReturnTripOptions(
    invoice.invoiceContainerNumber,
    invoice.tripId,
    emptyReturnContainersMatch(values),
    invoice.customerId
  );
  $("#empty-return-pdf-form").classList.add("hidden");
  $("#empty-return-pdf-message").classList.add("hidden");
  $("#empty-return-save-button").textContent = translateText("حفظ تعديلات الفاتورة");
  $("#empty-return-cancel-review").textContent = translateText("إلغاء التعديل");
  form.classList.remove("hidden");
  updateEmptyReturnMismatchNotice();
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function cancelEmptyReturnReview() {
  const wasEditing = Boolean(editingEmptyReturnInvoiceId);
  editingEmptyReturnInvoiceId = null;
  if (!wasEditing) $("#empty-return-pdf-form").reset();
  $("#empty-return-review-form").reset();
  $("#empty-return-review-form").classList.add("hidden");
  $("#empty-return-pdf-form").classList.remove("hidden");
  $("#empty-return-mismatch").classList.add("hidden");
  $("#empty-return-pdf-message").classList.add("hidden");
  $("#empty-return-save-button").textContent = translateText("حفظ الموعد والفاتورة");
  $("#empty-return-cancel-review").textContent = translateText("إلغاء المراجعة");
  emptyReturnPdfPreviewIdentity = "";
  emptyReturnAutoCustomerId = "";
  emptyReturnAutoDriverName = "";
}

function getEmptyReturnReviewValues() {
  const values = Object.fromEntries(new FormData($("#empty-return-review-form")).entries());
  if (!emptyReturnContainersMatch(values)) {
    showToast("يجب أن يتطابق رقم الحاوية في فاتورة إعادة الفارغ مع رقم الحاوية في تذكرة الموعد قبل الحفظ أو الربط.", true);
    return null;
  }
  if (values.appointmentDriverMobileNumber) {
    const phone = normalizePhoneNumber(values.appointmentDriverMobileNumber);
    if (!/^9665\d{8}$/.test(phone)) {
      showToast("أدخل رقم جوال سعودي صحيحاً بصيغة 9665xxxxxxxx.", true);
      return null;
    }
    values.appointmentDriverMobileNumber = phone;
  }
  return values;
}

async function handleEmptyReturnPdfPreview(event) {
  event.preventDefault();
  const appointmentInput = $("#empty-return-appointment-file");
  const invoiceInput = $("#empty-return-invoice-file");
  const files = [appointmentInput.files?.[0], invoiceInput.files?.[0]];
  if (files.some(file => !file)) return showToast("أدخل ملفي PDF المطلوبين.", true);
  if (files.some(file => !file.name.toLowerCase().endsWith(".pdf") || file.size > 5 * 1024 * 1024) ||
      files.reduce((total, file) => total + file.size, 0) > 8 * 1024 * 1024) {
    return showToast("تحقق من ملفات PDF: الحد 5 MB للملف و8 MB للمجموع.", true);
  }

  const button = $("#empty-return-extract-button");
  const message = $("#empty-return-pdf-message");
  button.disabled = true;
  message.textContent = translateText("جارٍ استخراج بيانات PDF...");
  message.classList.remove("hidden");
  try {
    const [appointmentData, invoiceData] = await Promise.all(files.map(readFileAsBase64));
    const result = await apiRequest("/api/empty-return-invoices/preview", {
      method: "POST",
      body: {
        files: files.map((file, index) => ({
          name: file.name,
          type: "application/pdf",
          data: index === 0 ? appointmentData : invoiceData
        }))
      }
    });
    const form = $("#empty-return-review-form");
    populateEmptyReturnCustomerOptions();
    for (const [name, value] of Object.entries(result.fields)) {
      const input = form.elements.namedItem(name);
      if (input) input.value = value || "";
    }
    form.elements.namedItem("invoiceCostAmount").value = result.fields.invoiceSubtotal || "";
    emptyReturnAutoDriverName = "";
    updateEmptyReturnDriverFromPhone();
    updateEmptyReturnCustomerFromContainer(true);
    $("#empty-return-trip-select").value = "";
    populateEmptyReturnTripOptions(result.fields.invoiceContainerNumber);
    updateEmptyReturnMismatchNotice();
    emptyReturnPdfPreviewIdentity = files.map(file => `${file.name}:${file.size}:${file.lastModified}`).join("|");
    form.classList.remove("hidden");
    message.textContent = translateText("تم استخراج البيانات. راجعها قبل الحفظ.");
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    message.textContent = error.message;
    showToast(error.message, true);
  } finally {
    button.disabled = false;
  }
}

async function handleEmptyReturnSave(event) {
  event.preventDefault();
  if (editingEmptyReturnInvoiceId) return handleEmptyReturnInvoiceUpdate();
  const appointmentFile = $("#empty-return-appointment-file").files?.[0];
  const invoiceFile = $("#empty-return-invoice-file").files?.[0];
  if (!appointmentFile || !invoiceFile) return showToast("أدخل ملفي PDF المطلوبين.", true);
  const currentPreviewIdentity = [appointmentFile, invoiceFile]
    .map(file => `${file.name}:${file.size}:${file.lastModified}`).join("|");
  if (!emptyReturnPdfPreviewIdentity || currentPreviewIdentity !== emptyReturnPdfPreviewIdentity) {
    return showToast("أعد استخراج البيانات بعد تغيير ملفات PDF.", true);
  }
  const form = event.currentTarget;
  const values = getEmptyReturnReviewValues();
  if (!values) return;
  const button = $("#empty-return-save-button");
  button.disabled = true;
  try {
    const [appointmentData, invoiceData] = await Promise.all([
      readFileAsBase64(appointmentFile),
      readFileAsBase64(invoiceFile)
    ]);
    await apiRequest("/api/empty-return-invoices", {
      method: "POST",
      body: {
        ...values,
        files: [
          { name: appointmentFile.name, type: "application/pdf", data: appointmentData },
          { name: invoiceFile.name, type: "application/pdf", data: invoiceData }
        ]
      }
    });
    const mismatch = emptyReturnInvoiceMismatch(values) && !values.tripId;
    $("#empty-return-pdf-form").reset();
    form.reset();
    form.classList.add("hidden");
    emptyReturnPdfPreviewIdentity = "";
    emptyReturnAutoCustomerId = "";
    emptyReturnAutoDriverName = "";
    $("#empty-return-pdf-message").textContent = mismatch
      ? translateText("تم حفظ الفاتورة دون ربط رحلة لأن مرجع الموعد مختلف في المستندين.")
      : translateText("تم حفظ موعد وفاتورة إعادة الفارغ.");
    $("#empty-return-pdf-message").classList.remove("hidden");
    await refreshServerState();
    showToast(mismatch
      ? "تم حفظ الفاتورة دون ربط رحلة لأن مرجع الموعد مختلف في المستندين."
      : "تم حفظ موعد وفاتورة إعادة الفارغ.");
  } catch (error) {
    showToast(error.message, true);
  } finally {
    button.disabled = false;
  }
}

async function handleEmptyReturnInvoiceUpdate() {
  const id = editingEmptyReturnInvoiceId;
  const values = getEmptyReturnReviewValues();
  if (!id || !values) return;
  const button = $("#empty-return-save-button");
  button.disabled = true;
  try {
    await apiRequest(`/api/empty-return-invoices/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: values
    });
    cancelEmptyReturnReview();
    await refreshServerState();
    showToast("تم تحديث فاتورة إعادة الفارغ.");
  } catch (error) {
    showToast(error.message, true);
  } finally {
    button.disabled = false;
  }
}

async function linkEmptyReturnTrip(id) {
  const invoice = (state.emptyReturnInvoices || []).find(item => item.id === id);
  const select = $$(".empty-return-link-select").find(item => item.dataset.id === id);
  if (!invoice || !select) return showToast("تعذر العثور على سجل إعادة الفارغ.", true);
  try {
    await apiRequest(`/api/empty-return-invoices/${encodeURIComponent(id)}/link`, {
      method: "PATCH",
      body: { tripId: select.value }
    });
    await refreshServerState();
    showToast("تم تحديث ربط الرحلة.");
  } catch (error) {
    showToast(error.message, true);
  }
}

async function deleteEmptyReturnInvoice(id) {
  const invoice = (state.emptyReturnInvoices || []).find(item => item.id === id);
  if (!invoice) return showToast("تعذر العثور على سجل إعادة الفارغ.", true);
  if (invoice.tripInvoiceNumber) {
    return showToast("لا يمكن تعديل أو حذف فاتورة إعادة الفارغ بعد فوترة الرحلة.", true);
  }
  if (!window.confirm(
    `${translateText("هل تريد حذف فاتورة إعادة الفارغ رقم ")}${invoice.invoiceNumber}${translateText("؟ لا يمكن التراجع عن هذا الإجراء.")}`
  )) return;

  try {
    await apiRequest(`/api/empty-return-invoices/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (editingEmptyReturnInvoiceId === id) cancelEmptyReturnReview();
    await refreshServerState();
    showToast("تم حذف فاتورة إعادة الفارغ ومرفقاتها.");
  } catch (error) {
    showToast(error.message, true);
  }
}

function beginFasahAppointmentEdit(id) {
  const appointment = state.fasahAppointments.find(item => item.id === id);
  if (!appointment) return showToast("تعذر العثور على موعد فسح محفوظ.", true);

  editingFasahAppointmentId = appointment.id;
  const form = $("#fasah-appointment-review-form");
  for (const [name, value] of Object.entries(appointment)) {
    const input = form.elements.namedItem(name);
    if (input && input.type !== "file") input.value = value || "";
  }
  $("#fasah-appointment-file").value = "";
  $("#fasah-appointment-file").disabled = false;
  $("#fasah-appointment-file").required = false;
  $("#fasah-pdf-extract-form").classList.add("hidden");
  $("#fasah-appointment-edit-hint").classList.remove("hidden");
  $("#fasah-appointment-save").textContent = translateText("حفظ تعديلات الموعد");
  $("#fasah-pdf-message").classList.add("hidden");
  form.classList.remove("hidden");
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function deleteFasahAppointment(id) {
  const appointment = state.fasahAppointments.find(item => item.id === id);
  if (!appointment) return showToast("تعذر العثور على موعد فسح محفوظ.", true);
  if (!window.confirm(`${translateText("هل تريد حذف موعد الفسح ")}${appointment.bookingReferenceNumber}${translateText("؟ لا يمكن التراجع عن هذا الإجراء.")}`)) return;

  try {
    await apiRequest(`/api/fasah/appointments/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (editingFasahAppointmentId === id) cancelFasahAppointmentPreview();
    if (latestFasahPdfExtraction?.appointmentId === id) latestFasahPdfExtraction = null;
    await refreshServerState();
    await renderFasahResults($("#fasah-query").value);
    renderFasahAppointments();
    showToast("تم حذف موعد فسح وملف PDF المرتبط به.");
  } catch (error) {
    showToast(error.message, true);
  }
}

function appointmentDeclarationNumber(appointment) {
  return appointment.exitDeclarationNumber || appointment.entryDeclarationNumber || "";
}

function appointmentContainerNumber(appointment) {
  return appointment.exitContainerNumber || appointment.entryContainerNumber || "";
}

function normalizeContainerNumber(value) {
  return String(value || "").trim().toLocaleUpperCase("en").replace(/\s/g, "");
}

function appointmentPortName(portName) {
  return String(portName || "").trim();
}

function portCityFromName(portName) {
  const value = String(portName || "").normalize("NFKC").toLocaleLowerCase("en");
  if (value.includes("جدة") || value.includes("jeddah")) return "جدة";
  if (value.includes("الملك عبدالله") || value.includes("king abdullah")) return "مدينة الملك عبدالله الاقتصادية";
  if (value.includes("الدمام") || value.includes("dammam") || value.includes("king abdulaziz")) return "الدمام";
  return "";
}

function updateClearancePortCity() {
  const portName = $("#clearance-port").value.trim();
  const city = portCityFromName($("#clearance-port").value);
  const cityInput = $("#clearance-port-city");
  cityInput.value = city;
  cityInput.required = Boolean(portName && !city);
  $("#clearance-port-city-field").classList.toggle("hidden", Boolean(city) || !portName);
}

function beginClearanceEdit(id) {
  const clearance = clearanceById(id);
  if (!clearance) return showToast("تعذر العثور على سجل الفسح.", true);
  if (state.docs.some(doc => doc.clearanceId === id)) {
    return showToast("لا يمكن تعديل بيانات فسح مرتبطة برحلة.", true);
  }

  editingClearanceId = id;
  pendingFasahAppointmentId = null;
  const form = $("#clearance-form");
  form.reset();
  $("#clearance-invoice-existing").innerHTML = "";
  for (const [field, value] of Object.entries({
    declarationNumber: clearance.declarationNumber,
    containerNumber: clearance.containerNumber,
    size: clearance.size === "20 قدم" ? "FT_20" : "FT_40",
    type: clearance.type,
    clearanceInvoiceCost: clearance.clearanceInvoiceCost || "",
    portName: clearance.port,
    status: clearance.status,
    clearedAt: clearance.clearedAt || ""
  })) {
    form.elements.namedItem(field).value = value;
  }
  const knownCity = portCityFromName(clearance.port);
  const cityInput = $("#clearance-port-city");
  cityInput.value = clearance.portCity || knownCity;
  cityInput.required = Boolean(clearance.port && !knownCity);
  $("#clearance-port-city-field").classList.toggle("hidden", Boolean(knownCity) || !clearance.port);
  $("#clearance-declaration-field").classList.remove("hidden");
  $("#clearance-invoice-existing").innerHTML = renderAttachmentLinks(
    (clearance.attachments || []).filter(file => file.category === "CLEARANCE_INVOICE"),
    "فاتورة الفسح"
  );
  $("#clearance-confirmed").checked = false;
  $("#clearance-submit-button").textContent = translateText("حفظ تعديلات الفسح");
  $("#cancel-clearance-edit").classList.remove("hidden");
  $("#clearance-form-wrap").classList.remove("hidden");
  updateClearanceConfirmation();
  $("#clearance-form").scrollIntoView({ behavior: "smooth", block: "center" });
}

function cancelClearanceEdit() {
  editingClearanceId = null;
  pendingFasahAppointmentId = null;
  $("#clearance-form").reset();
  $("#clearance-invoice-existing").innerHTML = "";
  $("#clearance-declaration-field").classList.remove("hidden");
  $("#clearance-submit-button").textContent = translateText("إضافة بيانات الفسح");
  $("#cancel-clearance-edit").classList.add("hidden");
  $("#clearance-form-wrap").classList.add("hidden");
  updateClearancePortCity();
  updateClearanceConfirmation();
}

function fillClearanceFormFromAppointment(appointment, appointmentId = null, resetForm = true) {
  const declarationNumber = appointmentDeclarationNumber(appointment).trim();
  const containerNumber = appointmentContainerNumber(appointment).trim();
  if (!declarationNumber && !containerNumber) return false;

  pendingFasahAppointmentId = appointmentId;
  const form = $("#clearance-form");
  if (resetForm) {
    form.reset();
    $("#clearance-invoice-existing").innerHTML = "";
  }
  if (declarationNumber) form.elements.namedItem("declarationNumber").value = declarationNumber;
  if (containerNumber) form.elements.namedItem("containerNumber").value = containerNumber;
  if (resetForm) {
    form.elements.namedItem("size").value = appointment.containerSize || "FT_40";
    form.elements.namedItem("type").value = appointment.containerType || "";
    form.elements.namedItem("status").value = "CLEARED";
  }
  const appointmentDate = appointment.clearedAt || appointment.appointmentDate || "";
  if (appointmentDate || resetForm) form.elements.namedItem("clearedAt").value = appointmentDate;
  if (resetForm || declarationNumber) {
    $("#clearance-declaration-field").classList.toggle("hidden", Boolean(declarationNumber));
  }
  $("#clearance-confirmed").checked = false;
  const portInput = $("#clearance-port");
  const portName = appointmentPortName(appointment.portName);
  if (resetForm || portName) {
    portInput.value = portName;
    updateClearancePortCity();
  }
  updateClearanceConfirmation();
  $("#clearance-form-wrap").classList.remove("hidden");
  return Boolean(declarationNumber && containerNumber);
}

function fillClearanceFromLatestPdf() {
  const latestSavedAppointment = [...(state.fasahAppointments || [])].sort((left, right) =>
    Date.parse(right.createdAt) - Date.parse(left.createdAt)
  )[0];
  const savedAt = latestSavedAppointment
    ? Date.parse(latestSavedAppointment.createdAt)
    : Number.NEGATIVE_INFINITY;
  const useCurrentExtraction = Boolean(latestFasahPdfExtraction) &&
    latestFasahPdfExtraction.extractedAt >= savedAt;
  const appointment = useCurrentExtraction
    ? latestFasahPdfExtraction.fields
    : latestSavedAppointment;
  const appointmentId = useCurrentExtraction
    ? latestFasahPdfExtraction.appointmentId
    : latestSavedAppointment?.id;
  if (!appointment) {
    return showToast("لا توجد بيانات PDF محفوظة. ارفع تذكرة فسح واستخرج بياناتها أولاً.", true);
  }

  const hasIdentifiers = Boolean(
    appointmentDeclarationNumber(appointment).trim() ||
    appointmentContainerNumber(appointment).trim()
  );
  if (!hasIdentifiers) {
    return showToast("أحدث تذكرة PDF لا تحتوي رقم البيان أو رقم الحاوية.", true);
  }

  const complete = fillClearanceFormFromAppointment(appointment, appointmentId, false);
  showToast(complete
    ? "تم جلب بيانات الفسح من أحدث PDF مستخرج."
    : "تم جلب البيانات المتاحة من أحدث PDF مستخرج. أكمل رقم البيان أو الحاوية الناقص يدوياً.", !complete);
}

function updateClearanceConfirmation() {
  const isCleared = $("#clearance-status").value === "CLEARED";
  const checkbox = $("#clearance-confirmed");
  checkbox.required = isCleared;
  $("#clearance-confirmation-wrap").classList.toggle("hidden", !isCleared);
  if (!isCleared) checkbox.checked = false;
}

function normalizePhoneNumber(value) {
  const digits = String(value || "")
    .replace(/[٠-٩۰-۹]/g, digit => String("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹".indexOf(digit) % 10))
    .replace(/\D/g, "");
  if (digits.startsWith("00966")) return `966${digits.slice(5)}`;
  if (digits.startsWith("966")) return digits;
  if (digits.startsWith("0")) return `966${digits.slice(1)}`;
  if (digits.length === 9 && digits.startsWith("5")) return `966${digits}`;
  return digits;
}

function matchIssueDriverFromAppointment(appointment) {
  const phone = normalizePhoneNumber(appointment.driverMobileNumber);
  if (!phone) return "unmatched";
  const matches = state.drivers.filter(driver =>
    !driver.deletedAt && driver.isActive &&
    normalizePhoneNumber(driver.phone) === phone
  );
  if (matches.length !== 1) return "unmatched";

  $("#issue-driver").value = matches[0].id;
  syncIssueTruckDriver("driver", false);
  autoMatchedIssueSelection = {
    clearanceId: $("#issue-clearance").value,
    driverId: matches[0].id,
    truckId: $("#issue-truck").value
  };
  return $("#issue-truck").value ? "matched" : "no_available_truck";
}

function resetAppointmentIssueContext() {
  issueDriverMatchSequence += 1;
  autoMatchedIssueSelection = null;
  $("#issue-truck").value = "";
  $("#issue-driver").value = "";
  $("#issue-customer").value = "";
  $("#issue-destination").value = "";
  $("#issue-return-date").value = "";
}

function prepareTripFromFasahAppointment(id) {
  const appointment = (state.fasahAppointments || []).find(item => item.id === id);
  if (!appointment) return showToast("تعذر العثور على موعد فسح محفوظ.", true);

  const declarationNumber = appointmentDeclarationNumber(appointment).trim();
  const containerNumber = appointmentContainerNumber(appointment).trim();
  if (!declarationNumber || !containerNumber) {
    return showToast("لا تتضمن التذكرة رقم بيان وحاوية صالحين.", true);
  }

  const matchingClearances = state.clearances.filter(item =>
    normalizeContainerNumber(item.containerNumber) === normalizeContainerNumber(containerNumber)
  );
  if (matchingClearances.length) {
    const clearance = matchingClearances[0];
    if (clearance.declarationNumber.trim() !== declarationNumber) {
      return showToast("الحاوية مرتبطة ببيان جمركي مختلف عن بيانات الموعد.", true);
    }
    if (clearance.status !== "CLEARED") {
      return showToast("الحاوية مسجلة لكن حالة الفسح ليست مفسوحة، لذلك لا يمكن إصدار طلب رحلة.", true);
    }
    if (state.docs.some(doc => doc.clearanceId === clearance.id)) {
      return showToast("تم إصدار وثيقة لهذا البيان.");
    }

    switchView("issue");
    resetAppointmentIssueContext();
    populateIssueOptions(clearance.id);
    $("#issue-clearance").value = clearance.id;
    renderSelectedClearance();
    const driverMatch = matchIssueDriverFromAppointment(appointment);
    if (driverMatch === "matched") showToast("تم مطابقة رقم الجوال مع السائق المسجل.");
    else if (driverMatch === "no_available_truck") showToast("تم مطابقة السائق، لكن لا توجد شاحنة متاحة مرتبطة به.", true);
    else showToast("رقم جوال التذكرة لا يطابق سائقاً نشطاً واحداً مسجلاً في النظام.", true);
    return;
  }

  fillClearanceFormFromAppointment(appointment, appointment.id);
  showToast("تم ملء البيان والحاوية واسم الميناء وتاريخ الموعد من PDF. المقاس افتراضياً 40 قدم؛ أدخل نوع الحاوية وراجع التاريخ وفق إثبات الفسح الرسمي.");
  $("#clearance-form").scrollIntoView({ behavior: "smooth", block: "center" });
}

async function renderFasahResults(query) {
  const container = $("#fasah-results");
  const term = String(query || "").trim().toLowerCase();
  if (!term) {
    container.innerHTML = "";
    return;
  }
  const searchId = ++fasahSearchSequence;
  container.innerHTML = `<div class="panel empty-state"><strong>جارٍ البحث في سجلات الفسح المحفوظة…</strong></div>`;
  let matches;
  let appointmentMatches;
  try {
    const result = await apiRequest(`/api/fasah/lookup?q=${encodeURIComponent(term)}`);
    if (searchId !== fasahSearchSequence) return;
    matches = Array.isArray(result.clearances) ? result.clearances : [];
    appointmentMatches = Array.isArray(result.appointments) ? result.appointments : [];
    const appointmentIds = new Set(appointmentMatches.map(item => item.id));
    state.fasahAppointments = [
      ...appointmentMatches,
      ...(state.fasahAppointments || []).filter(item => !appointmentIds.has(item.id))
    ].slice(0, 100);
    renderFasahAppointments();
    for (const clearance of matches) {
      const index = state.clearances.findIndex(item => item.id === clearance.id);
      if (index === -1) state.clearances.push(clearance);
      else state.clearances[index] = clearance;
    }
  } catch (error) {
    if (searchId !== fasahSearchSequence) return;
    container.innerHTML = `<div class="panel empty-state"><strong>${escapeHtml(error.message)}</strong></div>`;
    return;
  }
  if (!matches.length && !appointmentMatches.length) {
    container.innerHTML = translateText(`<div class="panel empty-state"><span>⌕</span><strong>لم يتم العثور على نتائج</strong><p>ابحث عن بيان أو موعد فسح مسجل.</p></div>`);
    return;
  }
  const clearanceCards = matches.map(item => {
    const alreadyIssued = state.docs.some(doc => doc.clearanceId === item.id);
    return `<article class="result-card">
      <div class="result-card-head"><div><h3>بيان جمركي: ${escapeHtml(item.declarationNumber)}</h3><p>حاوية ${escapeHtml(item.containerNumber)} · بيانات مدخلة يدوياً وغير متحققة من منصة فسح</p></div>${clearanceStatusPill(item.status)}</div>
      <div class="result-details">
        <div class="detail-item"><small>رقم الحاوية</small><strong>${escapeHtml(item.containerNumber)}</strong></div>
        <div class="detail-item"><small>المقاس والنوع</small><strong>${escapeHtml(item.size)} · ${CONTAINER_TYPES[item.type] || "أخرى"}</strong></div>
        <div class="detail-item"><small>تكلفة فاتورة الفسح (ريال سعودي)</small><strong>${escapeHtml(item.clearanceInvoiceCost ? formatCurrency(item.clearanceInvoiceCost) : "—")}</strong></div>
        <div class="detail-item"><small>الميناء</small><strong>${escapeHtml(item.port)}</strong></div>
        <div class="detail-item"><small>تاريخ الفسح</small><strong>${formatDate(item.clearedAt)}</strong></div>
      </div>
      ${renderAttachmentLinks((item.attachments || []).filter(file => file.category === "CLEARANCE_INVOICE"), "فاتورة الفسح")}
      ${renderAttachmentLinks((item.attachments || []).filter(file => file.category !== "CLEARANCE_INVOICE"), "مرفقات الفسح")}
      <div class="result-card-actions"><button class="button button-light" data-action="edit-clearance" data-id="${escapeHtml(item.id)}" ${alreadyIssued ? "disabled title=\"لا يمكن تعديل سجل مرتبط برحلة\"" : ""}>تعديل بيانات الفسح</button>${alreadyIssued
        ? `<span class="status-pill status-neutral">تم إصدار وثيقة لهذا البيان</span>`
        : `<button class="button button-primary" data-action="issue-clearance" data-id="${escapeHtml(item.id)}" ${item.status !== "CLEARED" ? "disabled" : ""}>إنشاء طلب رحلة <span>←</span></button>`}
      </div>
    </article>`;
  }).join("");
  container.innerHTML = translateText(clearanceCards) + appointmentMatches.map(renderFasahAppointmentCard).join("");
}

function hasActiveDriverAccount(driverId) {
  return state.accounts.some(account =>
    account.role === "DRIVER" && account.driverId === driverId && account.isActive && !account.deletedAt
  );
}

function appointmentMatchesClearance(appointment, clearance) {
  const declarationNumber = clearance.declarationNumber.trim().toLocaleUpperCase("en");
  const containerNumber = normalizeContainerNumber(clearance.containerNumber);
  return [
    [appointment.entryDeclarationNumber, appointment.entryContainerNumber],
    [appointment.exitDeclarationNumber, appointment.exitContainerNumber]
  ].some(([appointmentDeclaration, appointmentContainer]) =>
    String(appointmentDeclaration || "").trim().toLocaleUpperCase("en") === declarationNumber &&
    normalizeContainerNumber(appointmentContainer) === containerNumber
  );
}

function clearAutoMatchedIssueSelection() {
  if (!autoMatchedIssueSelection) return;
  if ($("#issue-driver").value === autoMatchedIssueSelection.driverId) {
    $("#issue-driver").value = "";
  }
  if (autoMatchedIssueSelection.truckId &&
      $("#issue-truck").value === autoMatchedIssueSelection.truckId) {
    $("#issue-truck").value = "";
  }
  autoMatchedIssueSelection = null;
  renderSelectedDriverContact();
}

async function matchIssueDriverToSelectedClearance() {
  const clearanceId = $("#issue-clearance").value;
  const requestId = ++issueDriverMatchSequence;
  clearAutoMatchedIssueSelection();
  if (!clearanceId) return;
  const clearance = clearanceById(clearanceId);
  if (!clearance) return;

  let appointments = (state.fasahAppointments || [])
    .filter(appointment => appointmentMatchesClearance(appointment, clearance));
  if (!appointments.length) {
    try {
      const queries = [...new Set([clearance.declarationNumber, clearance.containerNumber].filter(Boolean))];
      const results = await Promise.all(queries.map(query =>
        apiRequest(`/api/fasah/lookup?q=${encodeURIComponent(query)}`)
      ));
      appointments = results.flatMap(result => result.appointments || [])
        .filter(appointment => appointmentMatchesClearance(appointment, clearance));
    } catch (error) {
      if (requestId === issueDriverMatchSequence && $("#issue-clearance").value === clearanceId) {
        showToast(error.message, true);
      }
      return;
    }
  }
  if (requestId !== issueDriverMatchSequence || $("#issue-clearance").value !== clearanceId) return;
  if (!appointments.length) {
    showToast("لم يُعثر على موعد فسح مطابق للبيان والحاوية. اختر السائق يدوياً.");
    return;
  }

  appointments.sort((first, second) =>
    (Date.parse(second.createdAt) || 0) - (Date.parse(first.createdAt) || 0)
  );
  const appointment = appointments[0];
  if (!normalizePhoneNumber(appointment.driverMobileNumber)) {
    showToast("موعد الفسح المطابق لا يحتوي على رقم جوال السائق. اختر السائق يدوياً.");
    return;
  }
  const result = matchIssueDriverFromAppointment(appointment);
  if (result === "matched") {
    showToast("تم اختيار السائق تلقائياً بناءً على رقم الجوال في موعد الفسح.");
  } else if (result === "no_available_truck") {
    showToast("تمت مطابقة السائق، لكن لا توجد شاحنة متاحة مرتبطة به.", true);
  } else {
    showToast("رقم الجوال في موعد الفسح لا يطابق سائقاً نشطاً واحداً مسجلاً في النظام.", true);
  }
}

function populateIssueOptions(selectedId = "") {
  const clearanceSelect = $("#issue-clearance");
  const truckSelect = $("#issue-truck");
  const driverSelect = $("#issue-driver");
  const existingClearance = selectedId || clearanceSelect.value;
  const availableClearances = state.clearances.filter(item =>
    item.status === "CLEARED" && !state.docs.some(doc => doc.clearanceId === item.id)
  );
  const placeholder = availableClearances.length
    ? "اختر بياناً مفسوحاً غير مرتبط برحلة"
    : "لا توجد بيانات فسح مفسوحة متاحة";
  clearanceSelect.innerHTML = `<option value="">${translateText(placeholder)}</option>` + availableClearances.map(item =>
    `<option value="${escapeHtml(item.id)}">${escapeHtml(item.declarationNumber)} — ${escapeHtml(item.containerNumber)} (${translateText(CLEARANCE_LABELS[item.status]?.text || "قيد الإجراء")})</option>`
  ).join("");
  if (availableClearances.some(item => item.id === existingClearance)) clearanceSelect.value = existingClearance;
  const currentTruck = truckSelect.value;
  const currentDriver = driverSelect.value;
  const availableTrucks = state.trucks.filter(item => !item.deletedAt && item.status === "AVAILABLE");
  truckSelect.innerHTML = `<option value="">اختر الشاحنة</option>` + availableTrucks.map(item => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.fleetNumber)} — ${escapeHtml(item.plateNumber)}</option>`).join("");
  if (availableTrucks.some(item => item.id === currentTruck)) truckSelect.value = currentTruck;
  const availableDrivers = state.drivers.filter(item => !item.deletedAt && item.isActive).map(item => ({
    ...item,
    hasAccount: hasActiveDriverAccount(item.id)
  }));
  driverSelect.innerHTML = `<option value="">اختر السائق</option>` + availableDrivers.map(item =>
    `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)}${item.hasAccount ? "" : " — لا يوجد حساب نشط"}</option>`
  ).join("");
  if (availableDrivers.some(item => item.id === currentDriver)) driverSelect.value = currentDriver;
  if (truckSelect.value) syncIssueTruckDriver("truck", false);
  else if (driverSelect.value) syncIssueTruckDriver("driver", false);
  if (!$("#issue-return-date").value) $("#issue-return-date").value = dateOffset(5);
  renderSelectedClearance();
  renderSelectedDriverContact();
}

function renderSelectedDriverContact() {
  const container = $("#issue-driver-contact");
  const driver = driverById($("#issue-driver").value);
  if (!driver) {
    container.classList.add("hidden");
    container.textContent = "";
    return;
  }
  container.classList.remove("hidden");
  const accountWarning = hasActiveDriverAccount(driver.id)
    ? ""
    : `<p class="issue-driver-account-warning">${translateText("هذا السائق لا يملك حساباً مفعّلاً. يمكن إسناد الرحلة له، لكنه لن يستطيع الدخول إلى بوابة السائق أو قبول الرحلة إلكترونياً حتى يُنشأ له حساب.")}</p>`;
  container.innerHTML = `${translateText("جوال السائق")}: <strong>${escapeHtml(driver.phone || "—")}</strong>${accountWarning}`;
}

function syncIssueTruckDriver(source, notify = true) {
  const truckSelect = $("#issue-truck");
  const driverSelect = $("#issue-driver");
  if (notify) {
    issueDriverMatchSequence += 1;
    autoMatchedIssueSelection = null;
  }
  const availableTrucks = state.trucks.filter(item => !item.deletedAt && item.status === "AVAILABLE");

  if (source === "truck") {
    const truck = availableTrucks.find(item => item.id === truckSelect.value);
    const driver = truck && state.drivers.find(item =>
      item.id === truck.driverId && !item.deletedAt && item.isActive
    );
    driverSelect.value = driver?.id || "";
    renderSelectedDriverContact();
    if (truck && !driver && notify) {
      showToast("الشاحنة المحددة لا ترتبط بسائق نشط. حدّث تعيين السائق من شاشة الأسطول.", true);
    }
    return;
  }

  const driverId = driverSelect.value;
  const matches = availableTrucks.filter(item => item.driverId === driverId);
  if (matches.length === 1) {
    truckSelect.value = matches[0].id;
    renderSelectedDriverContact();
    return;
  }
  truckSelect.value = "";
  renderSelectedDriverContact();
  if (driverId && notify) {
    showToast(matches.length > 1
      ? "توجد أكثر من شاحنة متاحة مرتبطة بهذا السائق. اختر الشاحنة يدوياً."
      : "لا توجد شاحنة متاحة مرتبطة بهذا السائق. عيّن شاحنة متاحة من شاشة الأسطول.", true);
  }
}

function renderSelectedClearance() {
  const item = clearanceById($("#issue-clearance").value);
  const box = $("#selected-clearance");
  if (!item) {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }
  box.classList.remove("hidden");
  box.innerHTML = `الحاوية: <strong>${escapeHtml(item.containerNumber)}</strong> · الميناء: <strong>${escapeHtml(item.port)}</strong> · الحالة: ${CLEARANCE_LABELS[item.status]?.text || "غير معروفة"}${state.docs.some(doc => doc.clearanceId === item.id) ? " · يوجد إصدار سابق لهذا البيان." : ""}`;
}

function renderFleet() {
  const term = $("#truck-filter").value.trim().toLowerCase();
  const activeTrucks = state.trucks.filter(item => !item.deletedAt);
  const filtered = activeTrucks.filter(item => [item.fleetNumber, item.plateNumber, item.serialNumber, item.model, driverById(item.driverId)?.name].some(value => String(value || "").toLowerCase().includes(term)));
  $("#truck-count").textContent = activeTrucks.length;
  $("#truck-rows").innerHTML = filtered.length ? filtered.map(item => `<tr>
    <td><input class="select-checkbox truck-select" type="checkbox" data-id="${escapeHtml(item.id)}" aria-label="تحديد السيارة ${escapeHtml(item.plateNumber)}" ${selectedTruckIds.has(item.id) ? "checked" : ""}></td>
    <td>${escapeHtml(item.fleetNumber)}</td><td>${escapeHtml(item.plateNumber)}</td><td>${escapeHtml(item.serialNumber)}</td><td>${escapeHtml(item.model)}</td>
    <td><select class="truck-driver" data-id="${escapeHtml(item.id)}" aria-label="السائق المعيّن للسيارة ${escapeHtml(item.plateNumber)}"><option value="">غير معيّن</option>${state.drivers.filter(driver => !driver.deletedAt).map(driver => `<option value="${escapeHtml(driver.id)}" ${item.driverId === driver.id ? "selected" : ""}>${escapeHtml(driver.name)}${driver.isActive ? "" : " (غير نشط)"}</option>`).join("")}</select></td>
    <td><select class="truck-status" data-id="${escapeHtml(item.id)}" aria-label="حالة ${escapeHtml(item.fleetNumber)}">${Object.entries(TRUCK_STATUSES).map(([key, status]) => `<option value="${key}" ${item.status === key ? "selected" : ""}>${status.label}</option>`).join("")}</select></td>
    <td><div class="row-actions"><button class="edit-account-button" type="button" data-action="edit-truck" data-id="${escapeHtml(item.id)}" aria-label="تعديل السيارة ${escapeHtml(item.plateNumber)}">تعديل</button><button class="delete-button" type="button" data-action="delete-truck" data-id="${escapeHtml(item.id)}" aria-label="حذف السيارة ${escapeHtml(item.plateNumber)}">حذف</button></div></td>
  </tr>`).join("") : `<tr><td colspan="8" class="empty-row">لا توجد سيارات مطابقة.</td></tr>`;
  updateBulkControls("trucks", filtered.map(item => item.id));
}

function populateTruckDriverOptions() {
  const select = $("#truck-driver");
  const selectedDriver = select.value;
  select.innerHTML = `<option value="">اختر السائق</option>` + state.drivers
    .filter(driver => !driver.deletedAt && driver.isActive)
    .map(driver => `<option value="${escapeHtml(driver.id)}">${escapeHtml(driver.name)}</option>`)
    .join("");
  if (state.drivers.some(driver => driver.id === selectedDriver && driver.isActive && !driver.deletedAt)) select.value = selectedDriver;
}

function renderDrivers() {
  const term = $("#driver-filter").value.trim().toLowerCase();
  const activeDrivers = state.drivers.filter(item => !item.deletedAt);
  const filtered = activeDrivers.filter(item => [item.name, item.nationalId, item.phone, item.passportNumber || ""].some(value => value.toLowerCase().includes(term)));
  $("#driver-count").textContent = activeDrivers.length;
  $("#driver-rows").innerHTML = filtered.length ? filtered.map(item => `<tr>
    <td><input class="select-checkbox driver-select" type="checkbox" data-id="${escapeHtml(item.id)}" aria-label="تحديد السائق ${escapeHtml(item.name)}" ${selectedDriverIds.has(item.id) ? "checked" : ""}></td>
    <td>${escapeHtml(item.name)}</td><td>${escapeHtml(item.nationalId)}</td><td>${escapeHtml(item.phone)}</td><td>${escapeHtml(item.passportNumber || "—")}</td>
    <td><span class="status-pill ${item.isActive ? "status-available" : "status-neutral"}">${item.isActive ? "نشط" : "غير نشط"}</span></td>
    <td><div class="row-actions"><button class="edit-account-button" type="button" data-action="edit-driver" data-id="${escapeHtml(item.id)}" aria-label="تعديل السائق ${escapeHtml(item.name)}">تعديل</button><button class="delete-button" type="button" data-action="delete-driver" data-id="${escapeHtml(item.id)}" aria-label="حذف السائق ${escapeHtml(item.name)}">حذف</button></div></td>
  </tr>`).join("") : `<tr><td colspan="7" class="empty-row">لا يوجد سائقون مطابقون.</td></tr>`;
  updateBulkControls("drivers", filtered.map(item => item.id));
}

function updateBulkControls(type, visibleIds) {
  const selectedIds = type === "trucks" ? selectedTruckIds : selectedDriverIds;
  const prefix = type === "trucks" ? "truck" : "driver";
  const visibleSelectedCount = visibleIds.filter(id => selectedIds.has(id)).length;
  const selectAll = $(`#select-all-${type}`);
  selectAll.checked = visibleIds.length > 0 && visibleSelectedCount === visibleIds.length;
  selectAll.indeterminate = visibleSelectedCount > 0 && visibleSelectedCount < visibleIds.length;
  selectAll.disabled = visibleIds.length === 0;
  const count = $(`#${prefix}-selection-count`);
  const deleteButton = $(`#delete-selected-${type}`);
  const clearButton = $(`#clear-selected-${type}`);
  count.textContent = `تم تحديد ${selectedIds.size}`;
  count.classList.toggle("hidden", selectedIds.size === 0);
  deleteButton.disabled = selectedIds.size === 0;
  deleteButton.textContent = `حذف المحدد${selectedIds.size ? ` (${selectedIds.size})` : ""}`;
  clearButton.classList.toggle("hidden", selectedIds.size === 0);
}

async function deleteTruck(id) {
  const truck = truckById(id);
  if (!truck || truck.deletedAt) return;
  if (!window.confirm(`هل تريد حذف السيارة ${truck.plateNumber} نهائياً من قاعدة البيانات؟ ستبقى رحلاتها ووثائقها السابقة محفوظة في الأرشيف.`)) return;
  try {
    await apiRequest(`/api/trucks/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (editingTruckId === id) cancelTruckEdit();
    selectedTruckIds.delete(id);
    await refreshServerState();
    showToast("تم حذف السيارة نهائياً من قاعدة البيانات؛ بقيت وثائقها وتقاريرها السابقة محفوظة.");
  } catch (error) {
    showToast(error.message, true);
  }
}

function beginTruckEdit(id) {
  const truck = truckById(id);
  if (!truck || truck.deletedAt) return showToast("تعذر العثور على السيارة المطلوبة.", true);
  if (editingDriverId) cancelDriverEdit();
  const form = $("#truck-form");
  editingTruckId = truck.id;
  form.reset();
  populateTruckDriverOptions();
  form.elements.fleetNumber.value = truck.fleetNumber;
  form.elements.plateNumber.value = truck.plateNumber;
  form.elements.serialNumber.value = truck.serialNumber;
  form.elements.model.value = truck.model;
  form.elements.driverId.value = truck.driverId;
  $("#truck-submit-button").textContent = "حفظ التعديلات";
  $("#cancel-truck-edit").classList.remove("hidden");
  $("#truck-form-wrap").classList.remove("hidden");
  form.scrollIntoView({ behavior: "smooth", block: "center" });
}

function cancelTruckEdit() {
  editingTruckId = null;
  $("#truck-form").reset();
  $("#truck-submit-button").textContent = "حفظ الشاحنة";
  $("#cancel-truck-edit").classList.add("hidden");
  $("#truck-form-wrap").classList.add("hidden");
  populateTruckDriverOptions();
}

async function deleteDriver(id) {
  const driver = driverById(id);
  if (!driver || driver.deletedAt) return;
  if (!window.confirm(`هل تريد حذف السائق ${driver.name}؟ ستبقى بياناته ظاهرة في وثائقه السابقة.`)) return;
  try {
    await apiRequest(`/api/drivers/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (editingDriverId === id) cancelDriverEdit();
    selectedDriverIds.delete(id);
    await refreshServerState();
    showToast("تم حذف السائق من القائمة مع الاحتفاظ بسجلاته السابقة.");
  } catch (error) {
    showToast(error.message, true);
  }
}

function beginDriverEdit(id) {
  const driver = driverById(id);
  if (!driver || driver.deletedAt) return showToast("تعذر العثور على السائق المطلوب.", true);
  if (editingTruckId) cancelTruckEdit();
  const form = $("#driver-form");
  editingDriverId = driver.id;
  form.reset();
  form.elements.name.value = driver.name;
  form.elements.nationalId.value = driver.nationalId;
  form.elements.phone.value = driver.phone;
  form.elements.passportNumber.value = driver.passportNumber || "";
  $("#driver-submit-button").textContent = "حفظ التعديلات";
  $("#cancel-driver-edit").classList.remove("hidden");
  $("#driver-form-wrap").classList.remove("hidden");
  form.scrollIntoView({ behavior: "smooth", block: "center" });
}

function cancelDriverEdit() {
  editingDriverId = null;
  $("#driver-form").reset();
  $("#driver-submit-button").textContent = "حفظ السائق";
  $("#cancel-driver-edit").classList.add("hidden");
  $("#driver-form-wrap").classList.add("hidden");
}

async function deleteSelectedTrucks() {
  const selected = [...selectedTruckIds].map(truckById).filter(item => item && !item.deletedAt);
  if (!selected.length) return;
  if (!window.confirm(`تأكيد حذف ${selected.length} سيارة نهائياً من قاعدة البيانات؟ ستبقى رحلاتها ووثائقها السابقة محفوظة في الأرشيف.`)) return;
  try {
    const result = await apiRequest("/api/trucks/bulk-delete", {
      method: "POST",
      body: { ids: selected.map(item => item.id) }
    });
    if (result.deleted.includes(editingTruckId)) cancelTruckEdit();
    result.deleted.forEach(id => selectedTruckIds.delete(id));
    await refreshServerState();
    showToast(`تم حذف ${result.deleted.length} سيارة نهائياً من قاعدة البيانات.${result.blocked.length ? ` تم الإبقاء على ${result.blocked.length} سيارة لارتباطها برحلات نشطة.` : ""}`, result.blocked.length > 0);
  } catch (error) {
    showToast(error.message, true);
  }
}

async function deleteSelectedDrivers() {
  const selected = [...selectedDriverIds].map(driverById).filter(item => item && !item.deletedAt);
  if (!selected.length) return;
  if (!window.confirm(`تأكيد حذف ${selected.length} سائق؟ ستبقى سجلاتهم السابقة في الأرشيف.`)) return;
  try {
    const result = await apiRequest("/api/drivers/bulk-delete", {
      method: "POST",
      body: { ids: selected.map(item => item.id) }
    });
    if (result.deleted.includes(editingDriverId)) cancelDriverEdit();
    result.deleted.forEach(id => selectedDriverIds.delete(id));
    await refreshServerState();
    showToast(`تم حذف ${result.deleted.length} سائق.${result.blocked.length ? ` تم الإبقاء على ${result.blocked.length} سائق لارتباطه برحلات نشطة.` : ""}`, result.blocked.length > 0);
  } catch (error) {
    showToast(error.message, true);
  }
}

function selectVisibleRecords(type, visibleIds, selected) {
  const selectedIds = type === "trucks" ? selectedTruckIds : selectedDriverIds;
  visibleIds.forEach(id => selected ? selectedIds.add(id) : selectedIds.delete(id));
  updateBulkControls(type, visibleIds);
}

function clearSelection(type) {
  const selectedIds = type === "trucks" ? selectedTruckIds : selectedDriverIds;
  selectedIds.clear();
  if (type === "trucks") renderFleet();
  else renderDrivers();
}

function renderTripExpenses() {
  const expenses = state.tripExpenses || [];
  const editLabel = language === "en" ? "Edit" : "تعديل";
  const deleteLabel = language === "en" ? "Delete" : "حذف";
  const expenseLabel = language === "en" ? "expense for" : "تكلفة السائق";
  const canManageExpenses = currentAccount?.role === "ADMIN";
  const totalCents = expenses.reduce((sum, expense) => {
    const amount = Number(expense.amount);
    return sum + (Number.isFinite(amount) ? Math.round(amount * 100) : 0);
  }, 0);
  $("#expense-total").textContent = formatCurrency(totalCents / 100);
  $("#expense-count").textContent = expenses.length;
  $("#expense-rows").innerHTML = expenses.length ? expenses.map(expense => `
    <tr>
      <td>${escapeHtml(expense.plateNumber)}</td>
      <td>${escapeHtml(expense.driverName)}</td>
      <td>${escapeHtml(expense.nationalId)}</td>
      <td>${escapeHtml(expense.declarationNumber)} · ${escapeHtml(expense.containerNumber)}</td>
      <td>${formatCurrency(expense.amount)}</td>
      <td>${translateText(EXPENSE_TYPE_LABELS[expense.type] || "—")}</td>
      <td>${escapeHtml(expense.notes || "—")}</td>
      <td>${renderAttachmentLinks(expense.attachments, "مرفقات التكلفة") || "—"}</td>
      <td>${formatDateTime(expense.createdAt)}</td>
      <td>${canManageExpenses ? `<div class="row-actions"><button class="edit-account-button" type="button" data-action="edit-trip-expense" data-id="${escapeHtml(expense.id)}" aria-label="${editLabel} ${expenseLabel} ${escapeHtml(expense.driverName)}">${editLabel}</button><button class="delete-button" type="button" data-action="delete-trip-expense" data-id="${escapeHtml(expense.id)}" aria-label="${deleteLabel} ${expenseLabel} ${escapeHtml(expense.driverName)}">${deleteLabel}</button></div>` : "—"}</td>
    </tr>`).join("") : `<tr><td colspan="10" class="empty-row">${translateText("لا توجد تكاليف مسجلة.")}</td></tr>`;
}

function beginTripExpenseEdit(id) {
  const expense = (state.tripExpenses || []).find(item => item.id === id);
  if (!expense) return showToast("السجل المطلوب غير موجود.", true);

  editingTripExpenseId = expense.id;
  $("#expense-edit-amount").value = expense.amount;
  $("#expense-edit-type").value = expense.type;
  $("#expense-edit-notes").value = expense.notes || "";
  $("#expense-edit-attachments").value = "";
  $("#expense-edit-wrap").classList.remove("hidden");
  $("#expense-edit-wrap").scrollIntoView({ behavior: "smooth", block: "start" });
}

function cancelTripExpenseEdit() {
  editingTripExpenseId = null;
  $("#expense-edit-form").reset();
  $("#expense-edit-wrap").classList.add("hidden");
}

async function deleteTripExpense(id) {
  const expense = (state.tripExpenses || []).find(item => item.id === id);
  if (!expense) return showToast("السجل المطلوب غير موجود.", true);
  if (!window.confirm(
    `${translateText("هل تريد حذف تكلفة الرحلة للسائق ")}${expense.driverName}${translateText("؟ لا يمكن التراجع عن هذا الإجراء.")}`
  )) return;

  try {
    await apiRequest(`/api/trip-expenses/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (editingTripExpenseId === id) cancelTripExpenseEdit();
    await refreshServerState();
    showToast("تم حذف تكلفة الرحلة ومرفقاتها.");
  } catch (error) {
    showToast(error.message, true);
  }
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const separator = result.indexOf(",");
      if (separator < 0) return reject(new Error("تعذر قراءة ملف Excel. ارفع ملفاً صالحاً بصيغة .xlsx."));
      resolve(result.slice(separator + 1));
    };
    reader.onerror = () => reject(reader.error || new Error("تعذر قراءة ملف Excel. ارفع ملفاً صالحاً بصيغة .xlsx."));
    reader.readAsDataURL(file);
  });
}

async function importSpreadsheet(type, input) {
  const file = input.files?.[0];
  if (!file) return;
  const importButton = $(`#import-${type}-button`);
  if (!file.name.toLowerCase().endsWith(".xlsx")) {
    input.value = "";
    return showToast("اختر ملف Excel بصيغة .xlsx.", true);
  }
  if (file.size > 3 * 1024 * 1024) {
    input.value = "";
    return showToast("حجم ملف Excel يجب ألا يتجاوز 3 MB.", true);
  }
  importButton.disabled = true;
  try {
    showToast("جارٍ استيراد البيانات...");
    const data = await readFileAsBase64(file);
    const result = await apiRequest(`/api/${type}/import`, {
      method: "POST",
      body: { fileName: file.name, data }
    });
    await refreshServerState();
    showToast(type === "drivers"
      ? `تم استيراد ${result.imported} سائقاً بنجاح.`
      : `تم استيراد ${result.imported} سيارة بنجاح.`);
  } catch (error) {
    showToast(error.message, true);
  } finally {
    input.value = "";
    importButton.disabled = false;
  }
}

async function downloadImportTemplate(type) {
  try {
    const response = await fetch(`/api/import-templates/${type}`, { credentials: "same-origin" });
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(API_ERRORS[payload.error] || `تعذر تنزيل النموذج (${response.status}).`);
    }
    const url = URL.createObjectURL(await response.blob());
    const link = document.createElement("a");
    link.href = url;
    link.download = `north-world-${type}-template.xlsx`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("تم تنزيل نموذج Excel.");
  } catch (error) {
    showToast(error.message, true);
  }
}

function sortArchiveDocs(docs) {
  const direction = $("#archive-sort").value === "newest" ? -1 : 1;
  return [...docs].sort((a, b) =>
    direction * String(a.issuedAt || "").localeCompare(String(b.issuedAt || "")) ||
    String(a.tripId).localeCompare(String(b.tripId))
  );
}

function getFilteredArchiveDocs(query = "") {
  const term = String(query || "").trim().toLowerCase();
  const from = $("#archive-from").value;
  const to = $("#archive-to").value;
  const clearanceFrom = $("#archive-clearance-from").value;
  const clearanceTo = $("#archive-clearance-to").value;
  const customer = $("#archive-customer").value.trim().toLowerCase();
  return sortArchiveDocs(state.docs.filter(doc => {
    const operationDate = String(doc.issuedAt || "").slice(0, 10);
    const clearanceDate = String(doc.clearanceDate || "");
    if ((from && operationDate < from) || (to && operationDate > to)) return false;
    if ((clearanceFrom && (!clearanceDate || clearanceDate < clearanceFrom)) ||
        (clearanceTo && (!clearanceDate || clearanceDate > clearanceTo))) return false;
    if (customer && !String(doc.customerName || "").toLowerCase().includes(customer)) return false;
    const truck = truckForTrip(doc);
    return [
      doc.documentNumber,
      doc.declarationNumber,
      doc.containerNumber,
      truck?.plateNumber,
      doc.customerName,
      ...(doc.clearanceAttachments || []).map(file => file.name)
    ]
      .some(value => String(value || "").toLowerCase().includes(term));
  }));
}

function emptyReturnInvoiceDate(invoice) {
  return String(invoice.appointmentDate || invoice.createdAt || "").slice(0, 10);
}

function getFilteredArchiveEmptyReturnInvoices(query = "") {
  const term = String(query || "").trim().toLowerCase();
  const from = $("#archive-from").value;
  const to = $("#archive-to").value;
  const customer = $("#archive-customer").value.trim().toLowerCase();
  const matches = (state.emptyReturnInvoices || []).filter(invoice => {
    const appointmentDate = emptyReturnInvoiceDate(invoice);
    if ((from && appointmentDate < from) || (to && appointmentDate > to)) return false;
    if (customer && !String(invoice.customerName || "").toLowerCase().includes(customer)) return false;
    const linkedTrip = state.docs.find(trip => trip.tripId === invoice.tripId);
    const searchable = [
      invoice.customerName,
      invoice.appointmentReferenceNumber,
      invoice.invoiceAppointmentReference,
      invoice.invoiceNumber,
      invoice.internalInvoiceNumber,
      invoice.appointmentContainerNumber,
      invoice.invoiceContainerNumber,
      invoice.appointmentPortName,
      invoice.appointmentZoneGateName,
      invoice.appointmentVehiclePlateNumber,
      invoice.appointmentDriverName,
      invoice.appointmentDriverMobileNumber,
      linkedTrip?.declarationNumber,
      linkedTrip?.documentNumber,
      invoice.tripInvoiceNumber,
      ...(invoice.attachments || []).map(file => file.name)
    ];
    return !term || searchable.some(value => String(value || "").toLowerCase().includes(term));
  });
  const direction = $("#archive-sort").value === "newest" ? -1 : 1;
  return matches.sort((a, b) =>
    direction * emptyReturnInvoiceDate(a).localeCompare(emptyReturnInvoiceDate(b)) ||
    String(a.id).localeCompare(String(b.id))
  );
}

function updateArchiveSelectionControls(matches = getFilteredArchiveDocs($("#archive-query").value)) {
  const selectedVisible = matches.filter(doc => selectedArchiveTripIds.has(doc.tripId)).length;
  const selectAll = $("#archive-select-all");
  selectAll.checked = matches.length > 0 && selectedVisible === matches.length;
  selectAll.indeterminate = selectedVisible > 0 && selectedVisible < matches.length;
  selectAll.disabled = matches.length === 0;
  $("#archive-selection-count").textContent =
    `${selectedArchiveTripIds.size} ${translateText("عملية محددة")}`;
  $("#archive-export-pdf").disabled = selectedArchiveTripIds.size === 0;
}

function renderArchive(query = "") {
  const term = String(query || "").trim();
  const availableTripIds = new Set(state.docs.map(doc => doc.tripId));
  for (const tripId of selectedArchiveTripIds) {
    if (!availableTripIds.has(tripId)) selectedArchiveTripIds.delete(tripId);
  }
  const matches = getFilteredArchiveDocs(query);
  const emptyReturnMatches = getFilteredArchiveEmptyReturnInvoices(query);
  $("#archive-count").textContent = `${matches.length + emptyReturnMatches.length} ${translateText("سجل")}`;
  updateArchiveSelectionControls(matches);
  const container = $("#archive-results");
  if (!matches.length && !emptyReturnMatches.length) {
    container.innerHTML = `<div class="panel empty-state"><span>▣</span><strong>${translateText(term ? "لا توجد سجلات مطابقة" : "الأرشيف فارغ")}</strong><p>${translateText(term ? "جرّب البحث برقم مختلف." : "ستظهر الوثائق ومواعيد إعادة الفارغ هنا بعد حفظها.")}</p></div>`;
    return;
  }
  const documentCards = matches.map(doc => {
    const truck = truckForTrip(doc);
    const driver = driverById(doc.driverId);
    const status = documentStatus(doc);
    return `<article class="archive-card">
      <label class="archive-select-cell"><input type="checkbox" data-archive-select data-id="${escapeHtml(doc.tripId)}" ${selectedArchiveTripIds.has(doc.tripId) ? "checked" : ""} aria-label="${translateText("تحديد العملية")} ${escapeHtml(documentLabel(doc))}"></label>
      <div><h3>${escapeHtml(documentLabel(doc))}</h3><p>تاريخ الإصدار: ${doc.status === "DRAFT" ? "لم يصدر بعد" : formatDate(doc.issuedAt)}</p></div>
      <div><span class="status-pill ${status.className}">${status.text}</span><p>${escapeHtml(doc.declarationNumber)}</p></div>
      <div class="archive-meta">الحاوية: ${escapeHtml(doc.containerNumber)} · اللوحة: ${escapeHtml(truck?.plateNumber || "—")}<br>العميل: ${escapeHtml(doc.customerName)} · السائق: ${escapeHtml(driver?.name || "—")}${renderAttachmentLinks((doc.clearanceAttachments || []).filter(file => file.category === "CLEARANCE_INVOICE"), "فاتورة الفسح")}${renderAttachmentLinks(doc.attachments, "مرفقات وثيقة النقل")}</div>
      <div class="archive-actions"><button class="button button-secondary" data-action="pdf" data-id="${escapeHtml(doc.id)}">عرض / PDF</button>${doc.returnedAt || doc.cancelledAt ? "" : `<label class="eir-field">رقم إيصال EIR (اختياري)<input type="text" data-return-eir autocomplete="off"></label>`}${doc.cancelledAt ? `<span class="status-pill status-maintenance">${translateText("الملغاة")}</span>` : `<button class="button button-light" data-action="return" data-id="${escapeHtml(doc.id)}" ${doc.returnedAt ? "disabled" : ""}>تسجيل الإعادة</button>`}</div>
    </article>`;
  }).join("");
  const emptyReturnCards = emptyReturnMatches.map(invoice => {
    const linkedTrip = state.docs.find(trip => trip.tripId === invoice.tripId);
    const attachmentLinks = renderAttachmentLinks(
      invoice.attachments || [],
      "مرفقات إعادة الفارغ"
    );
    return `<article class="archive-card empty-return-archive-card">
      <div class="archive-record-mark">↻</div>
      <div><h3>${translateText("فاتورة إعادة الفارغ")} ${escapeHtml(invoice.invoiceNumber)}</h3><p>${translateText("تاريخ الموعد:")} ${formatDate(invoice.appointmentDate || invoice.createdAt)} ${escapeHtml(invoice.appointmentTime || "")}</p></div>
      <div><span class="status-pill status-pending">${translateText("موعد إعادة فارغ")}</span><p>${translateText("مرجع الموعد:")} ${escapeHtml(invoice.appointmentReferenceNumber)}</p></div>
      <div class="archive-meta">${translateText("الشركة:")} ${escapeHtml(invoice.customerName || "—")}<br>${translateText("الحاوية:")} ${escapeHtml(invoice.appointmentContainerNumber || invoice.invoiceContainerNumber)}<br>${translateText("السائق:")} ${escapeHtml(invoice.appointmentDriverName || "—")} · ${escapeHtml(invoice.appointmentDriverMobileNumber || "—")}<br>${translateText("الرحلة:")} ${escapeHtml(linkedTrip?.declarationNumber || linkedTrip?.documentNumber || translateText("غير مرتبطة"))}</div>
      <div class="archive-actions"><strong>${formatCurrency(invoice.invoiceTotalAmount)}</strong>${attachmentLinks}</div>
    </article>`;
  }).join("");
  container.innerHTML = `${documentCards}${emptyReturnCards ? `<section class="archive-empty-return-group"><div class="panel-heading"><div><h2>${translateText("مواعيد وفواتير إعادة الفارغ")}</h2><p>${emptyReturnMatches.length} ${translateText("سجل")}</p></div></div>${emptyReturnCards}</section>` : ""}`;
}

async function exportSelectedArchivePdf() {
  const selectedTrips = sortArchiveDocs(
    state.docs.filter(doc => selectedArchiveTripIds.has(doc.tripId))
  );
  if (!selectedTrips.length) return showToast("اختر عملية واحدة على الأقل لتصدير PDF.", true);

  const button = $("#archive-export-pdf");
  button.disabled = true;
  button.textContent = translateText("جارٍ تجهيز ملف PDF الموحد...");
  try {
    const response = await fetch("/api/archive/merge-pdf", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tripIds: selectedTrips.map(doc => doc.tripId),
        source: $("#archive-pdf-type").value
      })
    });
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(translateText(API_ERRORS[payload.error] || `تعذر تصدير PDF (${response.status}).`));
    }

    const url = URL.createObjectURL(await response.blob());
    const link = document.createElement("a");
    link.href = url;
    link.download = `north-world-archive-${dateOnly()}.pdf`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("تم دمج ملفات PDF المحددة وتنزيلها.");
  } catch (error) {
    showToast(error.message, true);
  } finally {
    button.textContent = translateText("تصدير PDF للعمليات المحددة");
    updateArchiveSelectionControls();
  }
}

function renderTripTracking() {
  const acceptedTrips = state.docs.filter(doc => Boolean(doc.acceptedAt));
  const activeTrips = acceptedTrips.filter(doc => !doc.returnedAt && !doc.cancelledAt);
  const completedTrips = acceptedTrips.filter(doc => Boolean(doc.returnedAt) && !doc.cancelledAt);
  const cancelledTrips = acceptedTrips.filter(doc => Boolean(doc.cancelledAt));
  $("#tracking-active-count").textContent = activeTrips.length;
  $("#tracking-completed-count").textContent = completedTrips.length;
  $("#tracking-cancelled-count").textContent = cancelledTrips.length;
  $("#tracking-last-updated").textContent = formatDateTime(trackingLastUpdatedAt);

  const statusFilter = $("#tracking-filter").value;
  const query = $("#tracking-query").value.trim().toLocaleLowerCase();
  const trips = acceptedTrips.filter(doc => {
    if (statusFilter === "active" && (doc.returnedAt || doc.cancelledAt)) return false;
    if (statusFilter === "completed" && (!doc.returnedAt || doc.cancelledAt)) return false;
    if (statusFilter === "cancelled" && !doc.cancelledAt) return false;
    const driver = driverById(doc.driverId);
    const truck = truckForTrip(doc);
    const searchable = [
      doc.documentNumber, doc.declarationNumber, doc.containerNumber,
      doc.customerName, doc.port, doc.destination, driver?.name,
      driver?.phone, truck?.plateNumber, truck?.fleetNumber
    ];
    return !query || searchable.some(value => String(value || "").toLocaleLowerCase().includes(query));
  }).sort((a, b) => {
    const aUpdatedAt = a.cancelledAt || a.stageHistory?.[a.stageHistory.length - 1]?.completedAt || a.acceptedAt;
    const bUpdatedAt = b.cancelledAt || b.stageHistory?.[b.stageHistory.length - 1]?.completedAt || b.acceptedAt;
    return String(bUpdatedAt).localeCompare(String(aUpdatedAt));
  });

  const container = $("#tracking-list");
  if (!trips.length) {
    container.innerHTML = translateText(`<div class="panel empty-state"><span>⌖</span><strong>لا توجد رحلات مقبولة تطابق البحث أو الفلتر.</strong></div>`);
    return;
  }

  container.innerHTML = trips.map(doc => {
    const driver = driverById(doc.driverId);
    const truck = truckForTrip(doc);
    const stageHistory = new Map((doc.stageHistory || []).map(update => [update.stage, update.completedAt]));
    const currentStageIndex = Number.isInteger(doc.tripStageIndex)
      ? Math.max(0, Math.min(doc.tripStageIndex, TRIP_STAGES.length - 1))
      : 0;
    const completed = Boolean(doc.returnedAt);
    const cancelled = Boolean(doc.cancelledAt);
    const active = !completed && !cancelled;
    const currentStage = TRIP_STAGES[currentStageIndex];
    const lastUpdate = doc.cancelledAt || doc.stageHistory?.[doc.stageHistory.length - 1]?.completedAt || doc.acceptedAt;
    const timeline = TRIP_STAGES.map((stage, index) => {
      const done = completed || index < currentStageIndex;
      const current = active && index === currentStageIndex;
      const enteredAt = index === 0
        ? doc.acceptedAt
        : stageHistory.get(TRIP_STAGES[index - 1].key);
      const timestamp = done ? stageHistory.get(stage.key) : current ? enteredAt : null;
      const marker = done ? "✓" : index + 1;
      return `<div class="tracking-stage ${done ? "done" : current ? "current" : ""}">
        <span class="tracking-stage-dot">${marker}</span>
        <span class="tracking-stage-label">${stage.label}</span>
        ${timestamp ? `<small>${formatDateTime(timestamp)}</small>` : ""}
      </div>`;
    }).join("");

    return `<article class="tracking-card">
      <div class="tracking-card-heading">
        <div><h2>${escapeHtml(doc.documentNumber || doc.declarationNumber)}</h2><p>البيان: ${escapeHtml(doc.declarationNumber)} · الحاوية: ${escapeHtml(doc.containerNumber)}</p></div>
        <span class="status-pill ${cancelled ? "status-maintenance" : completed ? "status-issued" : "status-on-trip"}">${cancelled ? translateText("الملغاة") : translateText(completed ? "مكتملة" : "قيد التنفيذ")}</span>
      </div>
      <div class="tracking-details">
        <div><small>السائق</small><strong>${escapeHtml(driver?.name || "—")}${driver?.phone ? ` · ${escapeHtml(driver.phone)}` : ""}</strong></div>
        <div><small>الشاحنة / رقم الأسطول</small><strong>${escapeHtml(truck?.plateNumber || "—")} · ${escapeHtml(truck?.fleetNumber || "—")}</strong></div>
        <div><small>المسار</small><strong>من: ${escapeHtml(doc.port)} · إلى: ${escapeHtml(doc.destination)}</strong></div>
        <div><small>قُبل الطلب في</small><strong>${formatDateTime(doc.acceptedAt)}</strong></div>
        <div><small>المرحلة الحالية</small><strong>${cancelled ? translateText("ألغيت الرحلة") : completed ? "تم إعادة الفارغ" : currentStage.label}</strong></div>
        <div><small>آخر تحديث</small><strong>${formatDateTime(lastUpdate)}</strong></div>
      </div>
      <div class="tracking-timeline-wrap"><div class="tracking-timeline">${timeline}</div></div>
      ${currentAccount?.role === "ADMIN" ? `
        <div class="driver-trip-actions tracking-actions">
          ${active ? `<label class="eir-field">رقم إيصال التسليم EIR (اختياري)<input type="text" data-tracking-eir autocomplete="off"></label>` : ""}
          <button class="button button-primary" type="button" data-action="complete-tracked-trip" data-id="${escapeHtml(doc.id)}" ${active ? "" : `disabled title="${translateText("لا يمكن إتمام رحلة مكتملة أو ملغاة.")}"`}>${translateText("إتمام الرحلة")}</button>
          <button class="button button-danger" type="button" data-action="cancel-tracked-trip" data-id="${escapeHtml(doc.tripId)}" ${!active || doc.invoiceId || doc.billingStatus !== "UNBILLED" ? `disabled title="${translateText("لا يمكن إلغاء رحلة غير نشطة أو مرتبطة بفاتورة.")}"` : ""}>${translateText("إلغاء الرحلة")}</button>
        </div>
      ` : ""}
    </article>`;
  }).join("");
}

async function refreshTracking(showConfirmation = false) {
  if (trackingRefreshInFlight) return;
  trackingRefreshInFlight = true;
  const button = $("#refresh-tracking");
  button.disabled = true;
  try {
    await refreshServerState();
    if (showConfirmation) showToast("تم تحديث تتبع الرحلات.");
  } catch (error) {
    showToast(error.message, true);
  } finally {
    trackingRefreshInFlight = false;
    button.disabled = false;
  }
}

function populatePortFilter() {
  const select = $("#filter-port");
  const selectedPort = select.value;
  select.innerHTML = `<option value="">كل الموانئ</option>` + state.ports
    .map(port => `<option value="${escapeHtml(port.name)}">${escapeHtml(port.name)}</option>`)
    .join("");
  if (state.ports.some(port => port.name === selectedPort)) select.value = selectedPort;
}

function filteredDocs() {
  const from = $("#filter-from").value;
  const to = $("#filter-to").value;
  const clearanceFrom = $("#filter-clearance-from")?.value || "";
  const clearanceTo = $("#filter-clearance-to")?.value || "";
  const port = $("#filter-port").value;
  const customer = $("#filter-customer").value.trim().toLowerCase();
  const status = $("#filter-return").value;
  return [...state.docs].filter(doc => {
    if (doc.cancelledAt) return false;
    const clearanceDate = String(clearanceById(doc.clearanceId)?.clearedAt || "").slice(0, 10);
    return (!from || doc.issuedAt >= from) &&
      (!to || doc.issuedAt <= to) &&
      (!clearanceFrom || (clearanceDate && clearanceDate >= clearanceFrom)) &&
      (!clearanceTo || (clearanceDate && clearanceDate <= clearanceTo)) &&
      (!port || doc.port === port) &&
      (!customer || doc.customerName.toLowerCase().includes(customer)) &&
      (!status || returnState(doc) === status);
  }).sort((a, b) => b.issuedAt.localeCompare(a.issuedAt));
}

function filteredEmptyReturnInvoices() {
  const from = $("#filter-from").value;
  const to = $("#filter-to").value;
  const port = $("#filter-port").value.trim().toLowerCase();
  const customer = $("#filter-customer").value.trim().toLowerCase();
  const status = $("#filter-return").value;
  return (state.emptyReturnInvoices || []).filter(invoice => {
    const appointmentDate = emptyReturnInvoiceDate(invoice);
    if ((from && appointmentDate < from) || (to && appointmentDate > to)) return false;
    if (customer && !String(invoice.customerName || "").toLowerCase().includes(customer)) return false;
    if (port && !String(invoice.appointmentPortName || "").toLowerCase().includes(port)) return false;
    if (status) {
      const trip = state.docs.find(item => item.tripId === invoice.tripId);
      if (!trip || returnState(trip) !== status) return false;
    }
    return true;
  }).sort((a, b) => emptyReturnInvoiceDate(b).localeCompare(emptyReturnInvoiceDate(a)));
}

function tripPdfAttachments(doc) {
  const expenses = (state.tripExpenses || [])
    .filter(expense => expense.tripId === doc.tripId)
    .flatMap(expense => expense.attachments || []);
  const emptyReturnAttachments = (state.emptyReturnInvoices || [])
    .filter(invoice => invoice.tripId === doc.tripId)
    .flatMap(invoice => invoice.attachments || []);
  const attachments = [
    ...(doc.clearanceAttachments || []),
    ...(doc.attachments || []),
    ...expenses,
    ...emptyReturnAttachments
  ];
  const uniqueAttachments = new Map();
  for (const attachment of attachments) {
    if (attachment.id && attachment.contentType === "application/pdf") {
      uniqueAttachments.set(attachment.id, attachment);
    }
  }
  return [...uniqueAttachments.values()];
}

function renderReports() {
  populatePortFilter();
  const docs = filteredDocs();
  const emptyReturnInvoices = filteredEmptyReturnInvoices();
  $("#report-count").textContent = `${docs.length} عملية`;
  $("#report-empty").classList.toggle("hidden", docs.length > 0);
  $("#company-trip-report-count").textContent = `${docs.length} ${translateText("رحلة")}`;
  $("#company-trip-report-rows").innerHTML = docs.length
    ? docs.map(doc => {
      const clearanceDate = doc.clearanceDate || clearanceById(doc.clearanceId)?.clearedAt;
      const attachments = renderAttachmentLinks(
        tripPdfAttachments(doc),
        "مرفقات الرحلة (PDF)"
      );
      return `<tr>
        <td>${escapeHtml(doc.customerName || "—")}</td>
        <td>من: ${escapeHtml(doc.origin || doc.port || "—")}<br>إلى: ${escapeHtml(doc.destination || "—")}</td>
        <td>${escapeHtml(doc.containerNumber || "—")}</td>
        <td>${formatDate(clearanceDate)}</td>
        <td>${doc.returnedAt ? formatDate(doc.returnedAt) : "—"}</td>
        <td>${attachments || `<span class="report-hint">${translateText("لا توجد مرفقات PDF لهذه الرحلة.")}</span>`}</td>
      </tr>`;
    }).join("")
    : `<tr><td colspan="6" class="empty-cell">${translateText("لا توجد رحلات مطابقة للفلاتر")}</td></tr>`;
  $("#report-rows").innerHTML = docs.map(doc => {
    const truck = truckForTrip(doc);
    const driver = driverById(doc.driverId);
    const returned = returnLabel(doc);
    const status = documentStatus(doc);
    return `<tr>
      <td>العملية: ${formatDate(doc.issuedAt)}<br>الفسح: ${formatDate(clearanceById(doc.clearanceId)?.clearedAt)}</td>
      <td>${escapeHtml(doc.customerName)}</td>
      <td>${escapeHtml(driver?.name || "—")}<br>${escapeHtml(driver?.nationalId || "—")}<br>${escapeHtml(driver?.phone || "—")}</td>
      <td><span class="doc-number">${escapeHtml(doc.documentNumber)}</span><br><span class="status-pill ${status.className}">${status.text}</span></td>
      <td>${escapeHtml(truck?.plateNumber || "—")}<br>رقم الأسطول: ${escapeHtml(truck?.fleetNumber || "—")}</td>
      <td>${escapeHtml(doc.containerNumber)}<br>${escapeHtml(doc.size)} · ${CONTAINER_TYPES[doc.type] || "أخرى"}<br>الرصاص: ${escapeHtml(doc.sealNumber || "—")}<br>البيان: ${escapeHtml(doc.declarationNumber)}</td>
      <td>من: ${escapeHtml(doc.port)}<br>إلى: ${escapeHtml(doc.destination)}</td>
      <td class="${returned.className}">${returned.text}<br>إيصال EIR: ${escapeHtml(doc.eir || "—")}<br>المهلة المجانية: ${formatDate(doc.freeTimeEndsAt)}</td>
    </tr>`;
  }).join("");
  $("#empty-return-report-count").textContent = `${emptyReturnInvoices.length} ${translateText("موعد")}`;
  $("#empty-return-report-rows").innerHTML = emptyReturnInvoices.length
    ? emptyReturnInvoices.map(invoice => {
      const trip = state.docs.find(item => item.tripId === invoice.tripId);
      const tripLabel = invoice.tripInvoiceNumber
        ? `${translateText("مفوترة:")} ${invoice.tripInvoiceNumber}`
        : trip
          ? `${translateText("مرتبطة:")} ${trip.declarationNumber || trip.documentNumber || trip.tripId}`
          : translateText("غير مرتبطة");
      return `<tr>
        <td>${formatDate(invoice.appointmentDate || invoice.createdAt)}<br>${escapeHtml(invoice.appointmentTime || "—")}</td>
        <td>${escapeHtml(invoice.customerName || "—")}</td>
        <td>${escapeHtml(invoice.appointmentReferenceNumber || "—")}</td>
        <td>${escapeHtml(invoice.invoiceNumber)}${invoice.internalInvoiceNumber ? `<br><small>${escapeHtml(invoice.internalInvoiceNumber)}</small>` : ""}</td>
        <td>${escapeHtml(invoice.appointmentContainerNumber || "—")}</td>
        <td>${escapeHtml(invoice.invoiceContainerNumber || "—")}</td>
        <td>${escapeHtml(invoice.appointmentDriverName || "—")}<br>${escapeHtml(invoice.appointmentDriverMobileNumber || "—")}</td>
        <td>${escapeHtml(invoice.appointmentPortName || "—")}<br>${escapeHtml(invoice.appointmentZoneGateName || "—")}</td>
        <td>${formatCurrency(invoice.invoiceTotalAmount)}</td>
        <td>${escapeHtml(tripLabel)}</td>
      </tr>`;
    }).join("")
    : `<tr><td colspan="10" class="empty-cell">${translateText("لا توجد مواعيد وفواتير إعادة فارغ مطابقة للفلاتر.")}</td></tr>`;
  renderDetailedStatement(docs);
}

function renderDetailedStatement(docs = filteredDocs()) {
  const area = $("#detailed-statement-area");
  if (!area) return;

  const clearanceInvoices = docs.filter(doc => Number(doc.clearanceInvoiceCost || 0) > 0);
  const emptyReturnInvoices = filteredEmptyReturnInvoices();
  const rows = docs.map((doc, index) => {
    const truck = truckForTrip(doc);
    const amount = Number(doc.clientRate || 0);
    const vat = Number((amount * 0.15).toFixed(2));
    return `
      <tr>
        <td>${index + 1}</td>
        <td>${formatDate(doc.issuedAt)}</td>
        <td>${escapeHtml(doc.documentNumber || doc.declarationNumber || "—")}</td>
        <td>${escapeHtml(truck?.plateNumber || "—")}</td>
        <td>${escapeHtml(doc.containerNumber || "—")}</td>
        <td>${escapeHtml(doc.destination || "—")}</td>
        <td class="statement-number">${amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
        <td class="statement-number">${vat.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
        <td class="statement-number">${(amount + vat).toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
      </tr>`;
  }).join("");

  const clearanceRows = clearanceInvoices.map((doc, index) => {
    const truck = truckForTrip(doc);
    const amount = Number(doc.clearanceInvoiceCost || 0);
    return `
      <tr>
        <td>${index + 1}</td>
        <td>${formatDate(doc.clearanceDate || doc.issuedAt)}</td>
        <td>${escapeHtml(doc.customerName || "—")}</td>
        <td>${escapeHtml(doc.declarationNumber || "—")}</td>
        <td>${escapeHtml(doc.containerNumber || "—")}</td>
        <td>${escapeHtml(truck?.plateNumber || "—")}</td>
        <td class="statement-number">${amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
      </tr>`;
  }).join("");
  const clearanceSubtotalCents = clearanceInvoices.reduce((sum, doc) =>
    sum + Math.round(Number(doc.clearanceInvoiceCost || 0) * 100), 0);

  const emptyReturnRows = emptyReturnInvoices.map((invoice, index) => {
    const trip = state.docs.find(doc => doc.tripId === invoice.tripId);
    const linkedRecord = trip?.declarationNumber || trip?.documentNumber || "غير مرتبطة برحلة";
    return `
      <tr>
        <td>${index + 1}</td>
        <td>${formatDate(invoice.appointmentDate || invoice.createdAt)}</td>
        <td>${escapeHtml(invoice.customerName || "—")}</td>
        <td>${escapeHtml(invoice.appointmentReferenceNumber || "—")}</td>
        <td>${escapeHtml(invoice.invoiceNumber || "—")}${invoice.internalInvoiceNumber ? `<br><small>${escapeHtml(invoice.internalInvoiceNumber)}</small>` : ""}</td>
        <td>${escapeHtml(invoice.invoiceContainerNumber || "—")}</td>
        <td>${escapeHtml(linkedRecord)}</td>
        <td class="statement-number">${Number(invoice.invoiceSubtotal || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
        <td class="statement-number">${Number(invoice.invoiceTaxRate || 0).toLocaleString("en-US", { maximumFractionDigits: 2 })}%</td>
        <td class="statement-number">${Number(invoice.invoiceTaxAmount || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
        <td class="statement-number">${Number(invoice.invoiceTotalAmount || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
      </tr>`;
  }).join("");
  const emptyReturnSubtotalCents = emptyReturnInvoices.reduce((sum, invoice) =>
    sum + Math.round(Number(invoice.invoiceSubtotal || 0) * 100), 0);
  const emptyReturnTaxCents = emptyReturnInvoices.reduce((sum, invoice) =>
    sum + Math.round(Number(invoice.invoiceTaxAmount || 0) * 100), 0);
  const emptyReturnTotalCents = emptyReturnInvoices.reduce((sum, invoice) =>
    sum + Math.round(Number(invoice.invoiceTotalAmount || 0) * 100), 0);

  const subtotal = docs.reduce((sum, doc) => sum + Number(doc.clientRate || 0), 0);
  const vat = Number((subtotal * 0.15).toFixed(2));
  const total = subtotal + vat;
  const reportCustomer = docs[0]?.customerName || emptyReturnInvoices[0]?.customerName || "جميع الشركات";

  area.innerHTML = `
    <div class="statement-sheet">
      <img class="stationery-background" src="assets/north-world-print-template.jpeg" alt="" aria-hidden="true">
      <div class="statement-header">
        <div class="statement-meta"><strong>كشف تفصيلي</strong><span>DETAILED STATEMENT</span><small>التاريخ: ${formatDate(dateOnly())}</small></div>
      </div>
      <div class="statement-company">
        <span>الشركة</span><strong>${escapeHtml(reportCustomer)}</strong>
      </div>
      <table class="statement-table">
        <thead><tr><th>#</th><th>التاريخ</th><th>رقم الوثيقة / البيان</th><th>السيارة</th><th>الحاوية</th><th>الوجهة</th><th>المبلغ</th><th>الضريبة 15%</th><th>الإجمالي</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="9" class="empty-cell">لا توجد عمليات مطابقة للفلاتر</td></tr>'}</tbody>
      </table>
      <div class="statement-totals">
        <div><span>الإجمالي قبل الضريبة</span><strong>${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</strong></div>
        <div><span>ضريبة القيمة المضافة</span><strong>${vat.toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</strong></div>
        <div class="statement-grand"><span>الإجمالي النهائي</span><strong>${total.toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</strong></div>
      </div>
      <h3 class="statement-section-title">تفصيل فواتير الفسح</h3>
      <table class="statement-table">
        <thead><tr><th>#</th><th>تاريخ الفسح</th><th>الشركة</th><th>رقم البيان</th><th>الحاوية</th><th>السيارة</th><th>تكلفة الفاتورة قبل الضريبة</th></tr></thead>
        <tbody>${clearanceRows || '<tr><td colspan="7" class="empty-cell">لا توجد تكاليف فواتير فسح مطابقة للفلاتر</td></tr>'}</tbody>
      </table>
      <div class="statement-section-total"><span>إجمالي تكاليف فواتير الفسح قبل الضريبة</span><strong>${(clearanceSubtotalCents / 100).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</strong></div>
      <h3 class="statement-section-title">تفصيل فواتير إعادة الفارغ</h3>
      <table class="statement-table">
        <thead><tr><th>#</th><th>التاريخ</th><th>الشركة</th><th>مرجع الموعد</th><th>رقم الفاتورة</th><th>الحاوية</th><th>الرحلة المرتبطة</th><th>قبل الضريبة</th><th>نسبة الضريبة</th><th>مبلغ الضريبة</th><th>الإجمالي</th></tr></thead>
        <tbody>${emptyReturnRows || '<tr><td colspan="11" class="empty-cell">لا توجد فواتير إعادة فارغ مطابقة للفلاتر</td></tr>'}</tbody>
      </table>
      <div class="statement-section-total">
        <span>إجمالي فواتير إعادة الفارغ</span>
        <strong>قبل الضريبة: ${(emptyReturnSubtotalCents / 100).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س · الضريبة: ${(emptyReturnTaxCents / 100).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س · الإجمالي: ${(emptyReturnTotalCents / 100).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</strong>
      </div>
      <div class="statement-signatures"><div><span>المحاسب</span></div><div><span>مدير الحسابات</span></div><div><span>الختم والتوقيع</span></div></div>
    </div>`;
}

function updateAccountRoleFields() {
  const isDriver = $("#account-role").value === "DRIVER";
  const field = $("#account-driver-field");
  const select = $("#account-driver");
  const selectedDriverId = select.value;
  field.classList.toggle("hidden", !isDriver);
  select.required = isDriver;
  const availableDrivers = state.drivers.filter(driver =>
    !driver.deletedAt && driver.isActive &&
    !state.accounts.some(account => account.id !== editingAccountId && account.role === "DRIVER" && account.driverId === driver.id && !account.deletedAt)
  );
  select.innerHTML = `<option value="">اختر السائق</option>` + availableDrivers
    .map(driver => `<option value="${escapeHtml(driver.id)}">${escapeHtml(driver.name)}</option>`)
    .join("");
  if (availableDrivers.some(driver => driver.id === selectedDriverId)) select.value = selectedDriverId;
}

function renderAccounts() {
  const accounts = state.accounts.filter(account => !account.deletedAt);
  $("#account-count").textContent = `${accounts.length} حساب`;
  $("#account-rows").innerHTML = accounts.length ? accounts.map(account => {
    const driver = account.role === "DRIVER" ? driverById(account.driverId) : null;
    return `<tr>
      <td>${escapeHtml(account.username)}</td>
      <td><span class="status-pill ${account.role === "ADMIN" ? "status-issued" : "status-neutral"}">${account.role === "ADMIN" ? "أدمن" : "سائق"}</span></td>
      <td>${escapeHtml(driver?.name || (account.role === "ADMIN" ? "—" : "سجل غير مرتبط"))}</td>
      <td>${formatDate(account.createdAt?.slice(0, 10))}</td>
      <td><button class="edit-account-button" type="button" data-action="edit-account" data-id="${escapeHtml(account.id)}" aria-label="تعديل حساب ${escapeHtml(account.username)}">تعديل</button></td>
    </tr>`;
  }).join("") : `<tr><td colspan="5" class="empty-row">لا توجد حسابات مستخدمين.</td></tr>`;
  updateAccountRoleFields();
}

function setAccountFormMode(isEditing) {
  const password = $("#account-form").elements.password;
  const passwordConfirm = $("#account-form").elements.passwordConfirm;
  $("#account-form-title").textContent = isEditing ? "تعديل حساب" : "إضافة حساب";
  $("#account-submit-button").textContent = isEditing ? "حفظ التعديلات" : "إنشاء الحساب";
  $("#account-form-actions").classList.toggle("editing", isEditing);
  $("#cancel-account-edit").classList.toggle("hidden", !isEditing);
  $("#account-password-title").textContent = isEditing ? "كلمة مرور جديدة (اختياري)" : "كلمة المرور";
  $("#account-password-confirm-title").textContent = isEditing ? "تأكيد كلمة المرور الجديدة" : "تأكيد كلمة المرور";
  password.required = !isEditing;
  passwordConfirm.required = !isEditing;
  password.minLength = isEditing ? 0 : 12;
  passwordConfirm.minLength = isEditing ? 0 : 12;
  password.placeholder = isEditing ? "اتركها فارغة للإبقاء على الحالية" : "١٢ حرفاً على الأقل";
  passwordConfirm.placeholder = isEditing ? "أعد كتابة كلمة المرور الجديدة" : "أعد كتابة كلمة المرور";
}

function beginAccountEdit(id) {
  const account = state.accounts.find(item => item.id === id && !item.deletedAt);
  if (!account) return showToast("تعذر العثور على الحساب المطلوب.", true);
  const form = $("#account-form");
  editingAccountId = account.id;
  form.reset();
  form.elements.username.value = account.username;
  $("#account-role").value = account.role;
  setAccountFormMode(true);
  updateAccountRoleFields();
  $("#account-driver").value = account.driverId || "";
  $("#account-form-title").scrollIntoView({ behavior: "smooth", block: "center" });
}

function cancelAccountEdit() {
  editingAccountId = null;
  $("#account-form").reset();
  setAccountFormMode(false);
  renderAccounts();
}

async function handleAccountSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = Object.fromEntries(new FormData(form).entries());
  const editingAccount = editingAccountId ? state.accounts.find(account => account.id === editingAccountId && !account.deletedAt) : null;
  if (editingAccountId && !editingAccount) {
    cancelAccountEdit();
    return showToast("لم يعد الحساب المحدد متاحاً للتعديل.", true);
  }
  const username = normalizedUsername(values.username);
  if (username.length < 3) return showToast("اسم المستخدم يجب أن يتكون من ٣ أحرف على الأقل.", true);
  if (state.accounts.some(account => account.id !== editingAccount?.id && normalizedUsername(account.username) === username && !account.deletedAt)) {
    return showToast("اسم المستخدم مستخدم بالفعل.", true);
  }
  const changingPassword = Boolean(values.password || values.passwordConfirm);
  if ((!editingAccount || changingPassword) && values.password.length < 12) return showToast("كلمة المرور يجب ألا تقل عن ١٢ حرفاً.", true);
  if (changingPassword && values.password !== values.passwordConfirm) return showToast("كلمتا المرور غير متطابقتين.", true);
  const role = values.role;
  if (!["ADMIN", "DRIVER"].includes(role)) return showToast("نوع الحساب المحدد غير صحيح.", true);
  if (editingAccount?.role === "ADMIN" && role !== "ADMIN" && state.accounts.filter(account => account.role === "ADMIN" && !account.deletedAt).length <= 1) {
    return showToast("لا يمكن تغيير نوع حساب آخر أدمن في النظام.", true);
  }
  const driver = role === "DRIVER" ? driverById(values.driverId) : null;
  if (role === "DRIVER" && (!driver || driver.deletedAt || !driver.isActive)) {
    return showToast("اختر سجلاً نشطاً لسائق لا يملك حساباً بعد.", true);
  }
  if (role === "DRIVER" && state.accounts.some(account => account.id !== editingAccount?.id && account.role === "DRIVER" && account.driverId === driver.id && !account.deletedAt)) {
    return showToast("لدى هذا السائق حساب مستخدم بالفعل.", true);
  }
  try {
    if (editingAccount) {
      const wasCurrentUser = currentAccount?.id === editingAccount.id;
      await apiRequest(`/api/accounts/${encodeURIComponent(editingAccount.id)}`, {
        method: "PATCH",
        body: {
          username,
          role,
          driverId: role === "DRIVER" ? driver.id : "",
          ...(changingPassword ? { password: values.password } : {})
        }
      });
      editingAccountId = null;
      form.reset();
      setAccountFormMode(false);
      if (wasCurrentUser) {
        await logout();
        showAuthMessage("تم تحديث الحساب. سجّل الدخول مجدداً.");
        return;
      }
      await refreshServerState();
      showToast("تم حفظ تعديلات الحساب.");
      return;
    }
    await apiRequest("/api/accounts", {
      method: "POST",
      body: { username, password: values.password, role, driverId: driver?.id || "" }
    });
    form.reset();
    setAccountFormMode(false);
    await refreshServerState();
    showToast("تم إنشاء الحساب. شارك اسم المستخدم وكلمة المرور مع صاحبه بشكل آمن.");
  } catch (error) {
    showToast(error.message, true);
  }
}

function renderDriverExpenses(driver) {
  const acceptedTrips = state.docs.filter(doc => doc.driverId === driver.id && doc.acceptedAt && !doc.cancelledAt);
  const select = $("#driver-expense-trip");
  const selectedTripId = select.value;
  select.innerHTML = `<option value="">${translateText("اختر الرحلة")}</option>` + acceptedTrips.map(doc => `
    <option value="${escapeHtml(doc.tripId)}">${escapeHtml(doc.declarationNumber)} — ${escapeHtml(doc.containerNumber)} (${escapeHtml(doc.port)})</option>
  `).join("");
  if (acceptedTrips.some(doc => doc.tripId === selectedTripId)) select.value = selectedTripId;
  select.disabled = acceptedTrips.length === 0;
  $("#driver-expense-submit").disabled = acceptedTrips.length === 0;
  $("#driver-expense-trip-hint").textContent = translateText(
    acceptedTrips.length ? "تظهر الرحلات بعد قبولها." : "لا توجد رحلات مقبولة لإضافة تكلفة."
  );

  const expenses = (state.tripExpenses || []).filter(expense => expense.driverId === driver.id);
  $("#driver-expense-rows").innerHTML = expenses.length ? expenses.map(expense => `
    <tr>
      <td>${escapeHtml(expense.declarationNumber)} · ${escapeHtml(expense.containerNumber)}</td>
      <td>${formatCurrency(expense.amount)}</td>
      <td>${translateText(EXPENSE_TYPE_LABELS[expense.type] || "—")}</td>
      <td>${escapeHtml(expense.notes || "—")}</td>
      <td>${renderAttachmentLinks(expense.attachments, "مرفقات التكلفة") || "—"}</td>
      <td>${formatDateTime(expense.createdAt)}</td>
    </tr>`).join("") : `<tr><td colspan="6" class="empty-row">${translateText("لا توجد تكاليف مسجلة.")}</td></tr>`;
}

function renderDriverDashboard() {
  if (currentAccount?.role !== "DRIVER") return;
  const driver = driverById(currentAccount.driverId);
  if (!driver || driver.deletedAt || !driver.isActive) return logout();
  const docs = state.docs.filter(doc => doc.driverId === driver.id).sort((a, b) => b.issuedAt.localeCompare(a.issuedAt));
  const requests = docs.filter(doc => doc.requestStatus === "PENDING");
  const trips = docs.filter(doc => doc.requestStatus === "ACCEPTED");
  const activeDocs = trips.filter(doc => !doc.returnedAt);
  renderDriverExpenses(driver);
  $("#driver-stat-total").textContent = docs.length;
  $("#driver-stat-active").textContent = activeDocs.length;
  $("#driver-stat-complete").textContent = trips.length - activeDocs.length;
  $("#driver-request-count").textContent = requests.length;
  $("#driver-request-list").innerHTML = requests.length ? requests.map(doc => {
    const truck = truckForTrip(doc);
    return `<article class="driver-request-card">
      <div class="driver-request-head"><div><h2>${escapeHtml(documentLabel(doc))}</h2><p>طلب جديد من الإدارة · بانتظار قبولك</p></div><span class="status-pill status-pending">بانتظار القبول</span></div>
      <div class="driver-request-details">
        <div><span>العميل</span><strong>${escapeHtml(doc.customerName)}</strong></div>
        <div><span>الحاوية والمقاس</span><strong>${escapeHtml(doc.containerNumber)} · ${escapeHtml(doc.size)}</strong></div>
        <div><span>الشاحنة</span><strong>${escapeHtml(truck?.plateNumber || "—")} · ${escapeHtml(truck?.fleetNumber || "—")}</strong></div>
        <div><span>الميناء ووجهة التسليم</span><strong>${language === "ar" ? `من: ${escapeHtml(doc.port)} إلى: ${escapeHtml(doc.destination)}` : `From: ${escapeHtml(doc.port)} → To: ${escapeHtml(doc.destination)}`}</strong></div>
        <div><span>موعد إعادة الحاوية</span><strong>${formatDate(doc.returnDueAt)}</strong></div>
        <div><span>تاريخ الرحلة</span><strong>${formatDate(doc.issuedAt)}</strong></div>
      </div>
      ${renderAttachmentLinks(doc.clearanceAttachments, "مرفقات الفسح")}
      ${renderAttachmentLinks(doc.attachments, "مرفقات وثيقة النقل")}
      <div class="driver-trip-actions"><span class="form-note">راجع تفاصيل الرحلة قبل القبول.</span><button class="button button-primary" type="button" data-action="accept-trip" data-id="${escapeHtml(doc.id)}">قبول الطلب وبدء الرحلة</button></div>
    </article>`;
  }).join("") : `<div class="driver-empty-state"><strong>لا توجد طلبات جديدة حالياً.</strong><p>ستظهر هنا الرحلات التي يعيّنها لك مدير النظام.</p></div>`;

  $("#driver-trip-list").innerHTML = trips.length ? trips.map(doc => {
    const truck = truckForTrip(doc);
    const currentStage = Math.max(0, Math.min(doc.tripStageIndex, TRIP_STAGES.length - 1));
    const timeline = TRIP_STAGES.map((stage, index) => {
      const stateClass = index < currentStage ? "done" : index === currentStage ? "current" : "";
      const marker = index < currentStage ? "✓" : index + 1;
      return `<div class="driver-timeline-step ${stateClass}"><span class="driver-timeline-dot">${marker}</span><span class="driver-timeline-label">${stage.label}</span></div>`;
    }).join("");
    const nextStage = TRIP_STAGES[currentStage];
    return `<article class="driver-trip-card">
      <div class="driver-trip-head"><div><h3>${escapeHtml(documentLabel(doc))}</h3><p>${doc.returnedAt ? "الرحلة مكتملة" : `المرحلة الحالية: ${nextStage.label}`}</p></div><span class="status-pill ${doc.returnedAt ? "status-issued" : "status-on-trip"}">${doc.returnedAt ? "مكتملة" : "قيد التنفيذ"}</span></div>
      <div class="driver-request-details">
        <div><span>العميل</span><strong>${escapeHtml(doc.customerName)}</strong></div>
        <div><span>الحاوية والمقاس</span><strong>${escapeHtml(doc.containerNumber)} · ${escapeHtml(doc.size)} · ${CONTAINER_TYPES[doc.type] || "أخرى"}</strong></div>
        <div><span>الشاحنة</span><strong>${escapeHtml(truck?.plateNumber || "—")}</strong></div>
        <div><span>الميناء</span><strong>${escapeHtml(doc.port)}</strong></div>
        <div><span>وجهة العميل</span><strong>${escapeHtml(doc.destination)}</strong></div>
        <div><span>موعد إعادة الحاوية</span><strong>${formatDate(doc.returnDueAt)}</strong></div>
      </div>
      ${renderAttachmentLinks(doc.clearanceAttachments, "مرفقات الفسح")}
      ${renderAttachmentLinks(doc.attachments, "مرفقات وثيقة النقل")}
      <div class="driver-timeline-wrap"><div class="driver-timeline">${timeline}</div></div>
      <div class="driver-trip-actions">
        <button class="button button-light" type="button" data-action="pdf" data-id="${escapeHtml(doc.id)}">عرض / PDF</button>
        ${doc.returnedAt
          ? `<span class="status-pill status-issued">الرحلة مكتملة${doc.eir ? ` · EIR: ${escapeHtml(doc.eir)}` : ""}</span>`
          : currentStage === TRIP_STAGES.length - 2
            ? `<label class="eir-field">رقم إيصال التسليم EIR (اختياري)<input type="text" data-eir-value autocomplete="off"></label><button class="button button-primary" type="button" data-action="complete-trip" data-id="${escapeHtml(doc.id)}">${nextStage.action}</button>`
            : `<button class="button button-primary" type="button" data-action="advance-trip" data-id="${escapeHtml(doc.id)}">${nextStage.action}</button>`}
      </div>
    </article>`;
  }).join("") : `<div class="driver-empty-state"><strong>لا توجد رحلات مرتبطة بحسابك حالياً.</strong><p>بعد قبول الطلب ستظهر مراحل الرحلة هنا.</p></div>`;
  showDriverTab(activeDriverTab);
}

async function acceptDriverTrip(id) {
  const doc = state.docs.find(item => item.id === id);
  if (!doc || currentAccount?.role !== "DRIVER" || doc.driverId !== currentAccount.driverId || doc.requestStatus !== "PENDING") {
    return showToast("لا يمكن قبول طلب غير مخصص لحسابك.", true);
  }
  try {
    await apiRequest(`/api/trips/${encodeURIComponent(doc.tripId)}/accept`, { method: "POST" });
    activeDriverTab = "trips";
    await refreshServerState();
    showToast("تم قبول الرحلة. ابدأ التوجه إلى الميناء.");
  } catch (error) {
    showToast(error.message, true);
  }
}

async function advanceDriverTrip(id, eirValue = "") {
  const doc = state.docs.find(item => item.id === id);
  if (!doc || currentAccount?.role !== "DRIVER" || doc.driverId !== currentAccount.driverId || doc.requestStatus !== "ACCEPTED" || doc.returnedAt) {
    return showToast("لا يمكن تحديث مرحلة هذه الرحلة.", true);
  }
  const currentStage = Number.isInteger(doc.tripStageIndex) ? doc.tripStageIndex : 0;
  if (currentStage < 0 || currentStage >= TRIP_STAGES.length - 1) return showToast("لا يمكن تحديث مرحلة هذه الرحلة.", true);
  try {
    await apiRequest(`/api/trips/${encodeURIComponent(doc.tripId)}/advance`, {
      method: "POST",
      body: { eir: String(eirValue).trim() }
    });
    await refreshServerState();
    showToast(currentStage === TRIP_STAGES.length - 2
      ? "تم تسجيل إعادة الفارغ وإكمال الرحلة."
      : "تم تحديث مرحلة الرحلة.");
  } catch (error) {
    showToast(error.message, true);
  }
}

async function extractTransportDocumentReference(input) {
  const requestId = ++transportReferenceExtractionSequence;
  const status = $("#transport-document-extraction-status");
  const selectedFiles = Array.from(input.files || []);
  const pdfFiles = selectedFiles.filter(file =>
    file.type === "application/pdf" || /\.pdf$/i.test(file.name)
  );
  if (!pdfFiles.length) {
    transportReferenceExtractionInFlight = false;
    status.classList.add("hidden");
    status.textContent = "";
    return;
  }

  const numberInput = $("#issue-manual-document-number");
  const dateInput = $("#issue-manual-document-date");
  const originalNumber = numberInput.value;
  const originalDate = dateInput.value;
  transportReferenceExtractionInFlight = true;
  status.textContent = translateText("جارٍ قراءة مستند النقل واستخراج المرجع...");
  status.classList.remove("hidden");
  try {
    const attachments = await encodeSelectedAttachments(input);
    if (requestId !== transportReferenceExtractionSequence) return;

    let extractedReference = null;
    let partialReference = null;
    let lastError = null;
    let completedPreview = false;
    for (const file of attachments.filter(attachment => attachment.type === "application/pdf")) {
      try {
        const reference = await apiRequest("/api/trips/document-reference/preview", {
          method: "POST",
          body: { fileName: file.name, data: file.data }
        });
        completedPreview = true;
        if (reference.documentNumber && reference.documentDate) {
          extractedReference = reference;
          break;
        }
        if ((reference.documentNumber || reference.documentDate) && !partialReference) {
          partialReference = reference;
        }
      } catch (error) {
        lastError = error;
      }
      if (requestId !== transportReferenceExtractionSequence) return;
    }

    const reference = extractedReference || partialReference;
    if (!reference) {
      const message = lastError && !completedPreview
        ? lastError.message
        : "لم يتم العثور على رقم الوثيقة أو تاريخها في ملفات PDF. أدخلهما يدوياً.";
      status.textContent = translateText(message);
      showToast(message, true);
      return;
    }

    if (reference.documentNumber && numberInput.value === originalNumber) {
      numberInput.value = reference.documentNumber;
    }
    if (reference.documentDate && dateInput.value === originalDate) {
      dateInput.value = reference.documentDate;
    }

    const complete = Boolean(reference.documentNumber && reference.documentDate);
    const message = complete
      ? "تم استخراج رقم الوثيقة وتاريخها من PDF. راجعهما قبل الحفظ."
      : "تم استخراج جزء من مرجع الوثيقة. أكمل الخانة الناقصة يدوياً.";
    status.textContent = translateText(message);
    showToast(message, !complete);
  } catch (error) {
    if (requestId !== transportReferenceExtractionSequence) return;
    status.textContent = translateText(error.message);
    showToast(error.message, true);
  } finally {
    if (requestId === transportReferenceExtractionSequence) {
      transportReferenceExtractionInFlight = false;
    }
  }
}

async function issueDocument(event) {
  event.preventDefault();
  const sendToDriver = event.submitter?.value !== "false";
  if (transportReferenceExtractionInFlight) {
    return showToast("انتظر انتهاء قراءة PDF قبل حفظ الرحلة.", true);
  }
  const clearance = clearanceById($("#issue-clearance").value);
  const truck = truckById($("#issue-truck").value);
  const driver = driverById($("#issue-driver").value);
  const customerName = $("#issue-customer").value.trim();
  const destination = $("#issue-destination").value.trim();
  const manualDocumentNumber = $("#issue-manual-document-number").value.trim();
  const manualDocumentDate = $("#issue-manual-document-date").value;
  if (!clearance || clearance.status !== "CLEARED") return showToast("اختر بياناً جمركياً مفسوحاً أولاً.", true);
  if (state.docs.some(doc => doc.clearanceId === clearance.id)) return showToast("سبق إصدار وثيقة لهذا البيان.", true);
  if (!truck || truck.status !== "AVAILABLE") return showToast("اختر شاحنة متاحة.", true);
  if (!driver || !driver.isActive) return showToast("اختر سائقاً نشطاً.", true);
  if (!customerName || !destination) return showToast("أكمل اسم الشركة ووجهة التسليم.", true);
  if (Boolean(manualDocumentNumber) !== Boolean(manualDocumentDate)) {
    return showToast("أدخل رقم الوثيقة وتاريخها معاً أو اتركهما فارغين.", true);
  }
  try {
    const attachments = await encodeSelectedAttachments($("#transport-attachments"));
    await apiRequest("/api/trips", {
      method: "POST",
      body: {
        clearanceId: clearance.id,
        truckId: truck.id,
        driverId: driver.id,
        customerName,
        destination,
        returnDueAt: $("#issue-return-date").value || "",
        clientRate: $("#issue-client-rate")?.value.trim() || "",
        manualDocumentNumber,
        manualDocumentDate,
        sendToDriver,
        attachments
      }
    });
    $("#issue-form").reset();
    $("#selected-clearance").classList.add("hidden");
    await refreshServerState();
    showToast(manualDocumentNumber
      ? sendToDriver
        ? "تم حفظ الرحلة وإرسال الطلب للسائق؛ مرجع الوثيقة مدخل يدوياً ولم يصدره النظام."
        : "تم حفظ الرحلة فقط دون إرسال الطلب للسائق؛ مرجع الوثيقة مدخل يدوياً ولم يصدره النظام."
      : sendToDriver
        ? "تم حفظ الرحلة وإرسال الطلب للسائق."
        : "تم حفظ الرحلة فقط دون إرسال الطلب للسائق.");
    switchView("dashboard");
  } catch (error) {
    showToast(error.message, true);
  }
}

async function recordReturn(id, eirValue = "") {
  const doc = state.docs.find(item => item.id === id);
  if (!doc || doc.returnedAt) return;
  if (doc.cancelledAt) return showToast(API_ERRORS.trip_cancelled, true);
  try {
    await apiRequest(`/api/trips/${encodeURIComponent(doc.tripId)}/return`, {
      method: "POST",
      body: { eir: String(eirValue).trim() }
    });
    await refreshServerState();
    showToast("تم تسجيل عودة الحاوية وتحديث حالة الشاحنة.");
  } catch (error) {
    showToast(error.message, true);
  }
}

async function cancelTrackedTrip(tripId) {
  const trip = state.docs.find(item => item.tripId === tripId);
  if (!trip || !trip.acceptedAt || trip.returnedAt || trip.cancelledAt) {
    return showToast(API_ERRORS.trip_cancel_unavailable, true);
  }
  if (trip.invoiceId || trip.billingStatus !== "UNBILLED") {
    return showToast(API_ERRORS.trip_cancel_unavailable, true);
  }
  const driverName = driverById(trip.driverId)?.name || "";
  const confirmation = language === "en"
    ? `Cancel the active trip for ${driverName}? The trip record and expenses will be retained.`
    : `هل تريد إلغاء الرحلة للسائق ${driverName}؟ سيبقى سجل الرحلة والمصروفات محفوظاً.`;
  if (!window.confirm(confirmation)) return;

  try {
    await apiRequest(`/api/trips/${encodeURIComponent(trip.tripId)}/cancel`, { method: "POST" });
    await refreshServerState();
    showToast(language === "en" ? "Trip cancelled and truck released." : "تم إلغاء الرحلة وتحرير الشاحنة.");
  } catch (error) {
    showToast(error.message, true);
  }
}

function printDocument(id) {
  const doc = state.docs.find(item => item.id === id);
  if (!doc) return showToast("تعذر العثور على الوثيقة.", true);
  const truck = truckForTrip(doc);
  const driver = driverById(doc.driverId);
  const isDraft = doc.status === "DRAFT";
  if (!isDraft) {
    return showToast(doc.source === "MANUAL_ENTRY"
      ? "هذه الوثيقة مسجلة يدوياً ولا توجد لها نسخة PDF مرفقة."
      : "تنزيل PDF الرسمي غير متاح قبل إعداد موصل المنصة المعتمد.", true);
  }
  const documentTitle = doc.documentNumber || "مسودة رحلة";
  let content = `
    <!doctype html><html lang="${language}" dir="${language === "ar" ? "rtl" : "ltr"}"><head><meta charset="utf-8"><title>${escapeHtml(documentTitle)}</title>
    <style>
      body{font-family:Tahoma,Arial,sans-serif;color:#17283d;margin:0;padding:40px;direction:${language === "ar" ? "rtl" : "ltr"}}
      .sheet{max-width:820px;margin:auto;border:1px solid #dfe6ed;padding:34px}
      header{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #187b69;padding-bottom:18px}
      h1{font-size:23px;margin:0 0 6px}p{margin:5px 0;color:#637487;font-size:13px}
      .mark{color:#168b73;font-size:23px;font-weight:bold}.ref{color:#2477b6;font-size:15px;font-weight:bold}
      h2{font-size:15px;margin:25px 0 10px}.grid{display:grid;grid-template-columns:1fr 1fr;border:1px solid #e6ebf0}
      .item{padding:12px;border-bottom:1px solid #e6ebf0}.item:nth-child(odd){border-${language === "ar" ? "left" : "right"}:1px solid #e6ebf0}
      small{display:block;color:#8391a0;margin-bottom:6px}strong{font-size:13px}
      .notice{margin-top:24px;padding:12px;background:#f3f8f6;color:#517767;font-size:11px}
      footer{margin-top:40px;display:flex;justify-content:space-between;color:#8090a0;font-size:11px}
      @media print{body{padding:0}.sheet{border:0}}
    </style></head><body><main class="sheet">
      <header><div><h1>ملخص رحلة داخلي</h1><p>مسودة داخلية — غير صادرة من منصة حكومية</p></div><div class="ref">${escapeHtml(doc.documentNumber || "مسودة")}</div></header>
      <h2>بيانات الوثيقة والبيان الجمركي</h2><div class="grid">
        <div class="item"><small>رقم البيان الجمركي</small><strong>${escapeHtml(doc.declarationNumber)}</strong></div>
        <div class="item"><small>تاريخ الإصدار</small><strong>${formatDate(doc.issuedAt)}</strong></div>
        <div class="item"><small>رقم الحاوية</small><strong>${escapeHtml(doc.containerNumber)}</strong></div>
        <div class="item"><small>المقاس والنوع</small><strong>${escapeHtml(doc.size)} · ${CONTAINER_TYPES[doc.type] || "أخرى"}</strong></div>
        <div class="item"><small>رقم الرصاص الملاحي</small><strong>${escapeHtml(doc.sealNumber || "—")}</strong></div>
        <div class="item"><small>اسم الباخرة</small><strong>${escapeHtml(doc.vesselName || "—")}</strong></div>
      </div>
      <h2>بيانات الرحلة</h2><div class="grid">
        <div class="item"><small>الميناء</small><strong>${escapeHtml(doc.port)}</strong></div>
        <div class="item"><small>وجهة التسليم</small><strong>${escapeHtml(doc.destination)}</strong></div>
        <div class="item"><small>الشركة المستلمة</small><strong>${escapeHtml(doc.customerName)}</strong></div>
        <div class="item"><small>الشاحنة / رقم الأسطول</small><strong>${escapeHtml(truck?.plateNumber || "—")} · ${escapeHtml(truck?.fleetNumber || "—")}</strong></div>
        <div class="item"><small>السائق</small><strong>${escapeHtml(driver?.name || "—")} · ${escapeHtml(driver?.phone || "—")}</strong></div>
        <div class="item"><small>موعد إعادة الفارغ</small><strong>${formatDate(doc.returnDueAt)}</strong></div>
      </div>
      <div class="notice">ملخص داخلي للرحلة فقط، ولا يُعد تصريحاً أو وثيقة صادرة من منصة حكومية.</div>
      <footer><span>عَالَمُ الشَّمَالِ لإدارة النقل</span><span>تاريخ الطباعة: ${formatDate(dateOnly())}</span></footer>
    </main><script>window.onload=function(){window.print()}<\/script></body></html>`;
  content = translateText(content);
  const printWindow = window.open("", "_blank");
  if (!printWindow) return showToast("اسمح بالنوافذ المنبثقة لعرض نسخة الطباعة.", true);
  printWindow.document.open();
  printWindow.document.write(content);
  printWindow.document.close();
}

async function exportExcel() {
  const params = new URLSearchParams();
  const from = $("#filter-from").value;
  const to = $("#filter-to").value;
  const clearanceFrom = $("#filter-clearance-from")?.value || "";
  const clearanceTo = $("#filter-clearance-to")?.value || "";
  const port = $("#filter-port").value;
  const customer = $("#filter-customer").value.trim();
  const returnStatus = $("#filter-return").value;
  if (from) params.set("from", from);
  if (to) params.set("to", to);
  if (clearanceFrom) params.set("clearanceFrom", clearanceFrom);
  if (clearanceTo) params.set("clearanceTo", clearanceTo);
  if (port) params.set("port", port);
  if (customer) params.set("customer", customer);
  if (returnStatus) params.set("returnStatus", returnStatus);

  try {
    const response = await fetch(`/api/reports.xlsx?${params}`, { credentials: "same-origin" });
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(API_ERRORS[payload.error] || `تعذر تصدير التقرير (${response.status}).`);
    }
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `north-world-report-${dateOnly()}.xlsx`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("تم تصدير التقرير من الخادم.");
  } catch (error) {
    showToast(error.message, true);
  }
}

async function exportClearancesExcel() {
  const query = $("#fasah-query").value.trim();
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  try {
    const response = await fetch(`/api/clearances.xlsx?${params}`, { credentials: "same-origin" });
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      throw new Error(API_ERRORS[payload.error] || `تعذر تصدير بيانات الفسح (${response.status}).`);
    }
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `north-world-clearances-${dateOnly()}.xlsx`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("تم تصدير بيانات الفسح إلى Excel.");
  } catch (error) {
    showToast(error.message, true);
  }
}

async function handleTruckSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = Object.fromEntries(new FormData(form).entries());
  if (!driverById(values.driverId)?.isActive) return showToast("اختر سائقاً نشطاً للسيارة.", true);
  const currentTruck = editingTruckId ? truckById(editingTruckId) : null;
  const identityFields = ["fleetNumber", "plateNumber", "serialNumber"];
  const duplicate = state.trucks.some(item => item.id !== editingTruckId && identityFields.some(field => {
    const submittedValue = values[field].trim().toLowerCase();
    const unchanged = currentTruck && submittedValue === currentTruck[field].toLowerCase();
    return !unchanged &&
      (currentTruck || !item.deletedAt) &&
      item[field].toLowerCase() === submittedValue;
  }));
  if (duplicate) {
    return showToast(editingTruckId ? "بيانات الشاحنة مسجلة مسبقاً." : "رقم الأسطول أو اللوحة أو الرقم التسلسلي مسجل مسبقاً.", true);
  }
  try {
    const editingTruck = Boolean(editingTruckId);
    await apiRequest(editingTruck ? `/api/trucks/${encodeURIComponent(editingTruckId)}` : "/api/trucks", {
      method: editingTruck ? "PATCH" : "POST",
      body: Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]))
    });
    await refreshServerState();
    if (editingTruck) {
      cancelTruckEdit();
      showToast("تم تحديث بيانات الشاحنة.");
    } else {
      form.reset();
      $("#truck-form-wrap").classList.add("hidden");
      showToast("تمت إضافة الشاحنة.");
    }
  } catch (error) {
    showToast(error.message, true);
  }
}

async function handleClearanceSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const isEditing = Boolean(editingClearanceId);
  const clearanceId = editingClearanceId;
  const values = Object.fromEntries(new FormData(form).entries());
  const appointment = pendingFasahAppointmentId
    ? (state.fasahAppointments || []).find(item => item.id === pendingFasahAppointmentId)
    : null;
  const appointmentMatchesClearance = Boolean(appointment &&
    appointmentDeclarationNumber(appointment).trim() === values.declarationNumber.trim() &&
    normalizeContainerNumber(appointmentContainerNumber(appointment)) === normalizeContainerNumber(values.containerNumber));
  const matchedAppointment = appointmentMatchesClearance ? appointment : null;
  if (matchedAppointment && values.status !== "CLEARED") {
    return showToast("لا يمكن استخدام بيانات الموعد لإصدار رحلة قبل تأكيد حالة الفسح.", true);
  }
  if (values.status === "CLEARED" && !$("#clearance-confirmed").checked) {
    return showToast("أكد حالة الفسح وتاريخه من مستند رسمي قبل الحفظ.", true);
  }
  if (values.status === "CLEARED" && !values.clearedAt) {
    return showToast("أدخل تاريخ الفسح للحاوية المفسوحة.", true);
  }
  const selectedAttachments = [
    ...Array.from($("#clearance-attachments").files || []),
    ...Array.from($("#clearance-invoice-attachment").files || [])
  ];
  if (selectedAttachments.length > 5) {
    return showToast("يمكن رفع 4 مستندات فسح وفاتورة فسح واحدة كحد أقصى.", true);
  }
  if (selectedAttachments.reduce((total, file) => total + file.size, 0) > 8 * 1024 * 1024) {
    return showToast("إجمالي المرفقات لا يتجاوز 8 MB.", true);
  }
  try {
    const attachments = await encodeSelectedAttachments($("#clearance-attachments"));
    const clearanceInvoiceAttachments = await encodeSelectedAttachments($("#clearance-invoice-attachment"));
    const clearance = await apiRequest(
      isEditing ? `/api/clearances/${encodeURIComponent(clearanceId)}` : "/api/clearances/manual",
      {
        method: isEditing ? "PATCH" : "POST",
        body: {
          ...values,
          clearanceConfirmed: $("#clearance-confirmed").checked,
          attachments,
          clearanceInvoiceAttachment: clearanceInvoiceAttachments[0] || null
        }
      }
    );
    editingClearanceId = null;
    pendingFasahAppointmentId = null;
    form.reset();
    $("#clearance-invoice-existing").innerHTML = "";
    $("#clearance-declaration-field").classList.remove("hidden");
    $("#clearance-submit-button").textContent = translateText("إضافة بيانات الفسح");
    $("#cancel-clearance-edit").classList.add("hidden");
    updateClearancePortCity();
    updateClearanceConfirmation();
    $("#clearance-form-wrap").classList.add("hidden");
    await refreshServerState();
    $("#fasah-query").value = clearance.declarationNumber;
    await renderFasahResults(clearance.declarationNumber);
    if (matchedAppointment && clearance.status === "CLEARED") {
      switchView("issue");
      resetAppointmentIssueContext();
      populateIssueOptions(clearance.id);
      $("#issue-clearance").value = clearance.id;
      renderSelectedClearance();
      const driverMatch = matchIssueDriverFromAppointment(matchedAppointment);
      if (driverMatch === "matched") showToast("تم حفظ بيانات الحاوية من الموعد، ومطابقة جوال السائق.");
      else if (driverMatch === "no_available_truck") showToast("تم مطابقة السائق، لكن لا توجد شاحنة متاحة مرتبطة به.", true);
      else showToast("رقم جوال التذكرة لا يطابق سائقاً نشطاً واحداً مسجلاً في النظام.", true);
      return;
    }
    showToast(isEditing
      ? "تم تحديث بيانات الفسح."
      : "تم حفظ بيانات الفسح اليدوية. لم يتم التحقق منها لدى منصة فسح.");
  } catch (error) {
    showToast(error.message, true);
  }
}

async function handleFasahPdfPreview(event) {
  event.preventDefault();
  const fileInput = $("#fasah-appointment-file");
  const extractButton = $("#fasah-pdf-extract-button");
  extractButton.disabled = true;
  try {
    const [file] = await encodeSelectedAttachments(fileInput);
    if (!file || file.type !== "application/pdf") throw new Error(translateText("اختر ملف PDF صحيحاً."));
    const result = await apiRequest("/api/fasah/appointments/preview", {
      method: "POST",
      body: { fileName: file.name, data: file.data }
    });
    latestFasahPdfExtraction = {
      fields: result.fields || {},
      extractedAt: Date.now(),
      appointmentId: null
    };
    const form = $("#fasah-appointment-review-form");
    for (const [key, value] of Object.entries(result.fields || {})) {
      const input = form.elements.namedItem(key);
      if (input && typeof value === "string") input.value = value;
    }
    const clearanceFieldsComplete = fillClearanceFormFromAppointment(result.fields || {});
    fileInput.disabled = true;
    form.classList.remove("hidden");
    const message = $("#fasah-pdf-message");
    message.textContent = result.fields?.missingFields?.length || !clearanceFieldsComplete
      ? translateText("بعض الحقول الأساسية لم تُستخرج. أكملها يدوياً قبل الحفظ.")
      : translateText("تم استخراج البيانات؛ راجعها ثم احفظ السجل.");
    message.classList.remove("hidden");
    if (clearanceFieldsComplete) {
      showToast("تم ملء البيان والحاوية واسم الميناء وتاريخ الموعد من PDF. المقاس افتراضياً 40 قدم؛ أدخل نوع الحاوية وراجع التاريخ وفق إثبات الفسح الرسمي.");
    }
  } catch (error) {
    showToast(error.message, true);
  } finally {
    extractButton.disabled = false;
  }
}

async function handleFasahAppointmentSave(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const isEditing = Boolean(editingFasahAppointmentId);
  const saveButton = $("#fasah-appointment-save");
  saveButton.disabled = true;
  try {
    const attachments = await encodeSelectedAttachments($("#fasah-appointment-file"));
    if ((!isEditing && attachments.length !== 1) ||
        attachments.length > 1 ||
        attachments.some(attachment => attachment.type !== "application/pdf")) {
      throw new Error(translateText("ارفع ملف PDF لتذكرة الموعد."));
    }
    const values = Object.fromEntries(new FormData(form).entries());
    const appointment = await apiRequest(isEditing
      ? `/api/fasah/appointments/${encodeURIComponent(editingFasahAppointmentId)}`
      : "/api/fasah/appointments", {
      method: isEditing ? "PATCH" : "POST",
      body: { ...values, ...(attachments.length ? { attachments } : {}) }
    });
    latestFasahPdfExtraction = {
      fields: appointment,
      extractedAt: Date.parse(appointment.createdAt) || Date.now(),
      appointmentId: appointment.id
    };
    cancelFasahAppointmentPreview();
    await refreshServerState();
    $("#fasah-query").value = appointment.bookingReferenceNumber;
    await renderFasahResults(appointment.bookingReferenceNumber);
    renderFasahAppointments();
    if (isEditing) {
      showToast("تم تحديث موعد فسح.");
      return;
    }
    const containerNumber = appointmentContainerNumber(appointment);
    const hasExistingClearance = Boolean(containerNumber) && state.clearances.some(item =>
      normalizeContainerNumber(item.containerNumber) === normalizeContainerNumber(containerNumber)
    );
    const clearanceFieldsComplete = !hasExistingClearance &&
      fillClearanceFormFromAppointment(appointment, appointment.id, false);
    showToast(clearanceFieldsComplete
      ? "تم حفظ موعد فسح مع ملف PDF، وتم تعبئة نموذج الفسح تلقائياً."
      : "تم حفظ موعد فسح مع ملف PDF. هذه بيانات التذكرة وليست تأكيداً لحالة الفسح.");
  } catch (error) {
    showToast(error.message, true);
  } finally {
    saveButton.disabled = false;
  }
}

function cancelFasahAppointmentPreview() {
  if (latestFasahPdfExtraction && !latestFasahPdfExtraction.appointmentId) {
    latestFasahPdfExtraction = null;
  }
  editingFasahAppointmentId = null;
  $("#fasah-pdf-extract-form").reset();
  $("#fasah-appointment-review-form").reset();
  $("#fasah-appointment-review-form").classList.add("hidden");
  $("#fasah-appointment-file").disabled = false;
  $("#fasah-appointment-file").required = true;
  $("#fasah-pdf-extract-form").classList.remove("hidden");
  $("#fasah-appointment-edit-hint").classList.add("hidden");
  $("#fasah-appointment-save").textContent = translateText("حفظ الموعد وملف PDF");
  $("#fasah-pdf-message").classList.add("hidden");
}

async function handleDriverSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = Object.fromEntries(new FormData(form).entries());
  if (state.drivers.some(item => !item.deletedAt && item.id !== editingDriverId && (
    item.nationalId.toLowerCase() === values.nationalId.trim().toLowerCase() ||
    (item.passportNumber || "").toLowerCase() === values.passportNumber.trim().toLowerCase()
  ))) {
    return showToast(editingDriverId ? "بيانات السائق مسجلة مسبقاً." : "رقم الهوية أو جواز السفر مسجل مسبقاً.", true);
  }
  try {
    const editingDriver = Boolean(editingDriverId);
    await apiRequest(editingDriver ? `/api/drivers/${encodeURIComponent(editingDriverId)}` : "/api/drivers", {
      method: editingDriver ? "PATCH" : "POST",
      body: Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]))
    });
    await refreshServerState();
    if (editingDriver) {
      cancelDriverEdit();
      showToast("تم تحديث بيانات السائق.");
    } else {
      form.reset();
      $("#driver-form-wrap").classList.add("hidden");
      showToast("تمت إضافة السائق.");
    }
  } catch (error) {
    showToast(error.message, true);
  }
}

async function handleTripExpenseSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = Object.fromEntries(new FormData(form).entries());
  const trip = state.docs.find(doc =>
    doc.tripId === values.tripId &&
    doc.driverId === currentAccount?.driverId &&
    doc.acceptedAt &&
    !doc.cancelledAt
  );
  if (!trip) return showToast("لا يمكن إضافة تكلفة لهذه الرحلة.", true);

  try {
    const attachments = await encodeSelectedAttachments($("#trip-expense-attachments"));
    await apiRequest("/api/trip-expenses", {
      method: "POST",
      body: {
        tripId: trip.tripId,
        amount: values.amount.trim(),
        type: values.type,
        notes: values.notes.trim(),
        attachments
      }
    });
    form.reset();
    await refreshServerState();
    showToast("تم تسجيل التكلفة.");
  } catch (error) {
    showToast(error.message, true);
  }
}

async function handleTripExpenseEditSubmit(event) {
  event.preventDefault();
  const expense = (state.tripExpenses || []).find(item => item.id === editingTripExpenseId);
  if (!expense) return showToast("السجل المطلوب غير موجود.", true);

  const form = event.currentTarget;
  const submitButton = $("#expense-edit-submit");
  submitButton.disabled = true;
  try {
    const values = Object.fromEntries(new FormData(form).entries());
    const attachments = await encodeSelectedAttachments($("#expense-edit-attachments"));
    await apiRequest(`/api/trip-expenses/${encodeURIComponent(expense.id)}`, {
      method: "PATCH",
      body: {
        amount: String(values.amount).trim(),
        type: values.type,
        notes: String(values.notes || "").trim(),
        ...(attachments.length ? { attachments } : {})
      }
    });
    cancelTripExpenseEdit();
    await refreshServerState();
    showToast("تم تحديث تكلفة الرحلة.");
  } catch (error) {
    showToast(error.message, true);
  } finally {
    submitButton.disabled = false;
  }
}

function clearReportFilters() {
  $("#filter-from").value = "";
  $("#filter-to").value = "";
  if ($("#filter-clearance-from")) $("#filter-clearance-from").value = "";
  if ($("#filter-clearance-to")) $("#filter-clearance-to").value = "";
  $("#filter-port").value = "";
  $("#filter-customer").value = "";
  $("#filter-return").value = "";
  renderReports();
}

// ==========================================
// COMPANIES, TARIFFS, DOMESTIC TRIPS & INVOICES MODULE
// ==========================================

let editingCompanyId = null;

function renderCompanies(query = "") {
  const tbody = $("#company-rows");
  if (!tbody) return;
  const q = String(query ?? $("#company-search")?.value ?? "").trim().toLowerCase();
  const companies = (state.customers || []).filter(company =>
    !q || [company.name, company.taxNumber, company.commercialRegistration, company.city]
      .some(value => String(value || "").toLowerCase().includes(q))
  );
  if ($("#company-count")) $("#company-count").textContent = companies.length;
  if ($("#company-empty")) $("#company-empty").classList.toggle("hidden", companies.length > 0);
  tbody.innerHTML = companies.map(company => `
    <tr>
      <td><strong>${escapeHtml(company.name)}</strong></td>
      <td>${escapeHtml(company.taxNumber || "—")}</td>
      <td>${escapeHtml(company.commercialRegistration || "—")}</td>
      <td>${escapeHtml(company.city || "—")}<br>${escapeHtml(company.district || "—")}</td>
      <td>${escapeHtml(company.phone || "—")}<br>${escapeHtml(company.email || "—")}</td>
      <td>
        <button class="button button-light button-small" data-action="edit-company" data-id="${escapeHtml(company.id)}">تعديل</button>
        <button class="button button-danger button-small" data-action="delete-company" data-id="${escapeHtml(company.id)}">حذف</button>
      </td>
    </tr>`).join("");
}

function resetCompanyForm() {
  editingCompanyId = null;
  const form = $("#company-form");
  if (!form) return;
  form.reset();
  $("#company-edit-id").value = "";
  $("#company-submit-button").textContent = "حفظ الشركة";
  $("#cancel-company-edit").classList.add("hidden");
  $("#company-form-wrap").classList.add("hidden");
}

function editCompany(companyId) {
  const company = (state.customers || []).find(item => item.id === companyId);
  if (!company) return;
  editingCompanyId = companyId;
  const form = $("#company-form");
  Object.entries(company).forEach(([key, value]) => {
    if (form.elements[key]) form.elements[key].value = value || "";
  });
  $("#company-edit-id").value = companyId;
  $("#company-submit-button").textContent = "حفظ تعديلات الشركة";
  $("#cancel-company-edit").classList.remove("hidden");
  $("#company-form-wrap").classList.remove("hidden");
  $("#company-form-wrap").scrollIntoView({ behavior: "smooth", block: "start" });
}

async function handleCompanySubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());
  delete data.id;
  try {
    const wasEditing = Boolean(editingCompanyId);
    await apiRequest(editingCompanyId ? `/api/customers/${encodeURIComponent(editingCompanyId)}` : "/api/customers", {
      method: editingCompanyId ? "PUT" : "POST",
      body: data
    });
    resetCompanyForm();
    await refreshServerState();
    showToast(wasEditing ? "تم تحديث بيانات الشركة." : "تمت إضافة الشركة.");
  } catch (error) {
    showToast(error.message, true);
  }
}

async function deleteCompany(companyId) {
  const company = (state.customers || []).find(item => item.id === companyId);
  if (!company) return;
  if (!confirm(`هل تريد حذف الشركة ${company.name}؟`)) return;
  try {
    await apiRequest(`/api/customers/${encodeURIComponent(companyId)}`, { method: "DELETE" });
    await refreshServerState();
    showToast("تم حذف الشركة.");
  } catch (error) {
    showToast(error.message, true);
  }
}

function populateCustomerDatalist() {
  const datalist = $("#customer-list");
  if (!datalist) return;
  const customers = new Set();
  (state.customers || []).forEach(c => c.name && customers.add(c.name));
  (state.docs || []).forEach(d => d.customerName && customers.add(d.customerName));
  (state.tariffs || []).forEach(t => t.customerName && customers.add(t.customerName));
  datalist.innerHTML = Array.from(customers).sort().map(name => `<option value="${escapeHtml(name)}">`).join("");
}

function findMatchingTariff(customerName, origin, destination) {
  if (!customerName || !destination) return null;
  const cName = customerName.trim().toLowerCase();
  const dest = destination.trim().toLowerCase();
  const orig = (origin || "").trim().toLowerCase();

  return (state.tariffs || []).find(t => {
    const matchCust = (t.customerName || "").toLowerCase() === cName;
    const matchDest = (t.destination || "").toLowerCase().includes(dest) || dest.includes((t.destination || "").toLowerCase());
    const matchOrig = !orig || (t.origin || "").toLowerCase().includes(orig) || orig.includes((t.origin || "").toLowerCase());
    return matchCust && matchDest && matchOrig;
  }) || (state.tariffs || []).find(t => {
    const matchCust = (t.customerName || "").toLowerCase() === cName;
    const matchDest = (t.destination || "").toLowerCase().includes(dest) || dest.includes((t.destination || "").toLowerCase());
    return matchCust && matchDest;
  });
}

function autoLookupIssueTariff() {
  const customer = $("#issue-customer")?.value.trim();
  const destination = $("#issue-destination")?.value.trim();
  const clearance = clearanceById($("#issue-clearance")?.value);
  const origin = clearance?.port?.name || "";
  const tariff = findMatchingTariff(customer, origin, destination);
  if (tariff) {
    if ($("#issue-client-rate")) $("#issue-client-rate").value = tariff.price;
  }
}

function populateDomesticOptions() {
  const truckSelect = $("#domestic-truck");
  const driverSelect = $("#domestic-driver");
  if (!truckSelect || !driverSelect) return;

  const currentTruck = truckSelect.value;
  const currentDriver = driverSelect.value;
  const editingTrip = editingDomesticTripId
    ? state.docs.find(doc => doc.tripId === editingDomesticTripId)
    : null;

  truckSelect.innerHTML = `<option value="">${translateText("اختر الشاحنة")}</option>` +
    state.trucks
      .filter(truck => !truck.deletedAt && (
        truck.status === "AVAILABLE" ||
        truck.id === currentTruck ||
        truck.id === editingTrip?.truckId
      ))
      .map(truck => {
        const assignedDriver = driverById(truck.driverId);
        const extra = assignedDriver ? ` (${assignedDriver.name})` : "";
        return `<option value="${escapeHtml(truck.id)}">${escapeHtml(truck.plateNumber)} — ${escapeHtml(truck.fleetNumber)}${extra}</option>`;
      }).join("");

  driverSelect.innerHTML = `<option value="">${translateText("اختر السائق")}</option>` +
    state.drivers
      .filter(driver => !driver.deletedAt && driver.isActive)
      .map(driver => `<option value="${escapeHtml(driver.id)}">${escapeHtml(driver.name)} (${escapeHtml(driver.phone)})</option>`)
      .join("");

  if (currentTruck) truckSelect.value = currentTruck;
  if (currentDriver) driverSelect.value = currentDriver;

  if ($("#domestic-doc-date") && !$("#domestic-doc-date").value) {
    $("#domestic-doc-date").value = dateOnly();
  }
}

function syncDomesticTruckDriver(source) {
  if (source === "driver") {
    const driverId = $("#domestic-driver")?.value;
    const truckSelect = $("#domestic-truck");
    if (!truckSelect) return;
    if (!driverId) {
      truckSelect.value = "";
      return;
    }

    const editingTrip = editingDomesticTripId
      ? state.docs.find(doc => doc.tripId === editingDomesticTripId)
      : null;
    const truck = state.trucks.find(t =>
      t.driverId === driverId &&
      !t.deletedAt &&
      (t.status === "AVAILABLE" ||
        t.status === "ASSIGNED" && (t.id === editingTrip?.truckId))
    );
    if (truck) {
      truckSelect.value = truck.id;
    } else {
      truckSelect.value = "";
    }
  } else if (source === "truck") {
    const truckId = $("#domestic-truck")?.value;
    if (!truckId) return;
    const truck = truckById(truckId);
    if (truck && truck.driverId && $("#domestic-driver")) $("#domestic-driver").value = truck.driverId;
  }
}

function renderDomesticTrips(query = "") {
  const tbody = $("#domestic-rows");
  if (!tbody) return;
  const q = String(query ?? $("#domestic-filter")?.value ?? "").trim().toLowerCase();

  const domesticDocs = state.docs.filter(doc => doc.tripType === "DOMESTIC");
  const filtered = domesticDocs.filter(doc => {
    if (!q) return true;
    return (
      (doc.customerName || "").toLowerCase().includes(q) ||
      (doc.origin || "").toLowerCase().includes(q) ||
      (doc.destination || "").toLowerCase().includes(q) ||
      (doc.issuedAt || "").toLowerCase().includes(q) ||
      (driverById(doc.driverId)?.name || "").toLowerCase().includes(q) ||
      (doc.truckPlateNumber || "").toLowerCase().includes(q) ||
      (doc.truckFleetNumber || "").toLowerCase().includes(q)
    );
  });

  if ($("#domestic-count")) $("#domestic-count").textContent = domesticDocs.length;
  if ($("#domestic-empty")) $("#domestic-empty").classList.toggle("hidden", filtered.length > 0);

  tbody.innerHTML = filtered.map(doc => {
    const driver = driverById(doc.driverId);
    const driverName = driver ? driver.name : "—";
    const canManage = domesticTripCanManage(doc);
    const truckName = doc.truckPlateNumber
      ? `${doc.truckPlateNumber}${doc.truckFleetNumber ? ` — ${doc.truckFleetNumber}` : ""}`
      : (doc.truckFleetNumber || "—");

    return `
      <tr>
        <td>${escapeHtml(doc.customerName || "—")}</td>
        <td>${escapeHtml(doc.origin || "—")}</td>
        <td>${escapeHtml(doc.destination || "—")}</td>
        <td>${formatDate(doc.issuedAt)}</td>
        <td>${escapeHtml(driverName)}</td>
        <td>${escapeHtml(truckName)}</td>
        <td>${doc.requestStatus === "DRAFT"
          ? translateText("محفوظة دون إرسال")
          : doc.requestStatus === "CANCELLED"
            ? translateText("ملغاة")
            : doc.returnedAt
              ? translateText("مكتملة")
              : doc.acceptedAt
                ? translateText("قيد التنفيذ")
                : translateText("مرسل للسائق")}</td>
        <td><div class="row-actions"><button class="edit-account-button" type="button" data-action="edit-domestic-trip" data-id="${escapeHtml(doc.tripId)}" ${canManage ? "" : `disabled title="${translateText("لا يمكن تعديل أو حذف رحلة بدأت أو أُضيفت لفاتورة أو لها مصروفات.")}"`}>${translateText("تعديل")}</button>${doc.requestStatus === "DRAFT" ? `<button class="button button-primary" type="button" data-action="send-domestic-trip" data-id="${escapeHtml(doc.tripId)}">${translateText("إرسال للسائق")}</button>` : ""}<button class="delete-button" type="button" data-action="delete-domestic-trip" data-id="${escapeHtml(doc.tripId)}" ${canManage ? "" : `disabled title="${translateText("لا يمكن تعديل أو حذف رحلة بدأت أو أُضيفت لفاتورة أو لها مصروفات.")}"`}>${translateText("حذف")}</button></div></td>
      </tr>
    `;
  }).join("");
}

function domesticTripCanManage(doc) {
  return doc.tripType === "DOMESTIC" &&
    ["PENDING", "DRAFT"].includes(doc.requestStatus) &&
    !doc.acceptedAt &&
    !doc.returnedAt &&
    doc.billingStatus === "UNBILLED" &&
    !doc.invoiceId &&
    !doc.documentNumber &&
    !(doc.stageHistory || []).length &&
    !(state.tripExpenses || []).some(expense => expense.tripId === doc.tripId);
}

function beginDomesticTripEdit(id) {
  const trip = state.docs.find(doc => doc.tripId === id && doc.tripType === "DOMESTIC");
  if (!trip || !domesticTripCanManage(trip)) {
    return showToast("لا يمكن تعديل أو حذف رحلة بدأت أو أُضيفت لفاتورة أو لها مصروفات.", true);
  }

  editingDomesticTripId = trip.tripId;
  $("#domestic-form-wrap").classList.remove("hidden");
  $("#domestic-trip-import-section").classList.add("hidden");
  $("#domestic-form-title").textContent = translateText("تعديل رحلة النقل خارج الميناء");
  const isDraft = trip.requestStatus === "DRAFT";
  $("#domestic-submit-button").textContent = translateText(isDraft
    ? "حفظ الرحلة وإرسال الطلب للسائق"
    : "حفظ تعديلات الرحلة");
  $("#domestic-submit-button").value = "true";
  $("#domestic-save-only-button").classList.toggle("hidden", !isDraft);
  $("#domestic-save-only-button").textContent = translateText("حفظ فقط");
  $("#domestic-customer").value = trip.customerName || "";
  $("#domestic-origin").value = trip.origin || "";
  $("#domestic-destination").value = trip.destination || "";
  $("#domestic-doc-date").value = trip.issuedAt || "";
  populateDomesticOptions();
  $("#domestic-driver").value = trip.driverId;
  $("#domestic-truck").value = trip.truckId;
  $("#domestic-form-wrap").scrollIntoView({ behavior: "smooth", block: "start" });
}

function cancelDomesticTripEdit() {
  editingDomesticTripId = null;
  $("#domestic-trip-form").reset();
  $("#domestic-form-wrap").classList.add("hidden");
  $("#domestic-trip-import-section").classList.remove("hidden");
  $("#domestic-form-title").textContent = translateText("بيانات الرحلة خارج الميناء");
  $("#domestic-submit-button").textContent = translateText("حفظ وإرسال الطلب للسائق");
  $("#domestic-submit-button").value = "true";
  $("#domestic-save-only-button").classList.remove("hidden");
  $("#domestic-save-only-button").textContent = translateText("حفظ فقط");
  populateDomesticOptions();
}

async function deleteDomesticTrip(id) {
  const trip = state.docs.find(doc => doc.tripId === id && doc.tripType === "DOMESTIC");
  if (!trip || !domesticTripCanManage(trip)) {
    return showToast("لا يمكن تعديل أو حذف رحلة بدأت أو أُضيفت لفاتورة أو لها مصروفات.", true);
  }
  if (!window.confirm(
    `${translateText("هل تريد حذف رحلة النقل خارج الميناء للشركة ")}${trip.customerName}${translateText("؟ سيُعاد تعيين الشاحنة كمتاحة.")}`
  )) return;

  try {
    await apiRequest(`/api/trips/domestic/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (editingDomesticTripId === id) cancelDomesticTripEdit();
    await refreshServerState();
    renderDomesticTrips($("#domestic-filter").value);
    showToast("تم حذف رحلة النقل خارج الميناء وإتاحة الشاحنة.");
  } catch (error) {
    showToast(error.message, true);
  }
}

async function sendDomesticTrip(id) {
  try {
    await apiRequest(`/api/trips/domestic/${encodeURIComponent(id)}/send`, { method: "POST" });
    await refreshServerState();
    renderDomesticTrips($("#domestic-filter").value);
    showToast("تم إرسال الطلب للسائق بنجاح.");
  } catch (error) {
    showToast(error.message, true);
  }
}

async function handleDomesticTripSubmit(event) {
  event.preventDefault();
  const isEditing = Boolean(editingDomesticTripId);
  const customerName = $("#domestic-customer")?.value.trim();
  const origin = $("#domestic-origin")?.value.trim();
  const destination = $("#domestic-destination")?.value.trim();
  const driverId = $("#domestic-driver")?.value;
  const truckId = $("#domestic-truck")?.value;
  const manualDocumentDate = $("#domestic-doc-date")?.value || dateOnly();
  const sendToDriver = event.submitter?.value !== "false";

  if (!customerName || !origin || !destination) {
    return showToast("أكمل اسم الشركة وموقعي التحميل والتسليم.", true);
  }
  if (!truckId) return showToast("اختر شاحنة متاحة.", true);
  if (!driverId) return showToast("اختر سائقاً نشطاً.", true);

  const driver = driverById(driverId);
  if (!driver || !driver.isActive) return showToast("اختر سائقاً نشطاً.", true);
  if (!state.accounts.some(account => account.role === "DRIVER" && account.driverId === driver.id && !account.deletedAt)) {
    return showToast("أنشئ حساباً للسائق المحدد قبل تعيين رحلة له.", true);
  }

  try {
    await apiRequest(isEditing
      ? `/api/trips/domestic/${encodeURIComponent(editingDomesticTripId)}`
      : "/api/trips/domestic", {
      method: isEditing ? "PATCH" : "POST",
      body: {
        customerName,
        origin,
        destination,
        truckId,
        driverId,
        manualDocumentDate,
        sendToDriver,
      }
    });

    cancelDomesticTripEdit();
    await refreshServerState();
    renderDomesticTrips($("#domestic-filter").value);
    showToast(isEditing
      ? sendToDriver
        ? "تم حفظ الرحلة وإرسال الطلب للسائق بنجاح."
        : "تم حفظ الرحلة دون إرسال الطلب للسائق."
      : sendToDriver
        ? "تم تسجيل رحلة النقل خارج الميناء وإرسال الطلب للسائق بنجاح!"
        : "تم حفظ الرحلة دون إرسال الطلب للسائق.");
    switchView("domestic");
  } catch (error) {
    showToast(error.message, true);
  }
}

async function importDomesticTrips() {
  const input = $("#domestic-trip-import-file");
  const file = input.files?.[0];
  if (!file) return showToast("اختر ملف Excel بصيغة .xlsx.", true);
  if (!file.name.toLowerCase().endsWith(".xlsx")) {
    input.value = "";
    return showToast("اختر ملف Excel بصيغة .xlsx.", true);
  }
  if (file.size > 3 * 1024 * 1024) {
    input.value = "";
    return showToast("حجم ملف Excel يجب ألا يتجاوز 3 MB.", true);
  }

  const button = $("#import-domestic-trips-button");
  button.disabled = true;
  try {
    showToast("جارٍ استيراد البيانات...");
    const data = await readFileAsBase64(file);
    const result = await apiRequest("/api/trips/domestic/import", {
      method: "POST",
      body: {
        fileName: file.name,
        data,
        sendToDriver: $("#domestic-trip-import-send").checked
      }
    });
    await refreshServerState();
    renderDomesticTrips($("#domestic-filter").value);
    input.value = "";
    $("#domestic-trip-import-send").checked = false;
    showToast(`${translateText("تم استيراد ")}${result.imported} ${translateText("رحلة بنجاح.")}`);
  } catch (error) {
    showToast(error.message, true);
  } finally {
    button.disabled = false;
  }
}

function renderTariffs(query = "") {
  const tbody = $("#tariff-rows");
  if (!tbody) return;
  const q = String(query ?? $("#tariff-search")?.value ?? "").trim().toLowerCase();

  const filtered = (state.tariffs || []).filter(item => {
    if (!q) return true;
    return (
      (item.customerName || "").toLowerCase().includes(q) ||
      (item.origin || "").toLowerCase().includes(q) ||
      (item.destination || "").toLowerCase().includes(q) ||
      (item.notes || "").toLowerCase().includes(q)
    );
  });

  if ($("#tariff-count")) $("#tariff-count").textContent = (state.tariffs || []).length;
  if ($("#tariff-empty")) $("#tariff-empty").classList.toggle("hidden", filtered.length > 0);

  tbody.innerHTML = filtered.map(item => `
    <tr>
      <td><strong>${escapeHtml(item.customerName)}</strong></td>
      <td>${escapeHtml(item.origin)}</td>
      <td>${escapeHtml(item.destination)}</td>
      <td><strong style="color: #059669;">${Number(item.price).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</strong></td>
      <td><small>${escapeHtml(item.notes || "—")}</small></td>
      <td>
        <button class="button button-light button-small" data-action="edit-tariff" data-id="${escapeHtml(item.id)}">${translateText("تعديل")}</button>
        <button class="button button-danger button-small" data-action="delete-tariff" data-id="${escapeHtml(item.id)}">${translateText("حذف")}</button>
      </td>
    </tr>
  `).join("");
}

async function handleTariffSubmit(event) {
  event.preventDefault();
  const customerName = $("#tariff-customer")?.value.trim();
  const origin = $("#tariff-origin")?.value.trim();
  const destination = $("#tariff-destination")?.value.trim();
  const price = $("#tariff-price")?.value.trim();
  const notes = $("#tariff-notes")?.value.trim() || "";

  if (!customerName || !origin || !destination || !price) {
    return showToast("أكمل اسم الشركة والمسار وسعر النقل.", true);
  }

  try {
    if (editingTariffId) {
      await apiRequest(`/api/tariffs/${encodeURIComponent(editingTariffId)}`, {
        method: "PUT",
        body: { customerName, origin, destination, price, notes }
      });
      showToast("تم تحديث سعر المسار.");
    } else {
      await apiRequest("/api/tariffs", {
        method: "POST",
        body: { customerName, origin, destination, price, notes }
      });
      showToast("تمت إضافة سعر المسار للشركة.");
    }
    cancelTariffEdit();
    await refreshServerState();
  } catch (error) {
    showToast(error.message, true);
  }
}

function editTariff(id) {
  const tariff = (state.tariffs || []).find(t => t.id === id);
  if (!tariff) return;
  editingTariffId = id;
  if ($("#tariff-edit-id")) $("#tariff-edit-id").value = id;
  if ($("#tariff-customer")) {
    $("#tariff-customer").value = tariff.customerName;
  }
  if ($("#tariff-origin")) $("#tariff-origin").value = tariff.origin;
  if ($("#tariff-destination")) $("#tariff-destination").value = tariff.destination;
  if ($("#tariff-price")) $("#tariff-price").value = tariff.price;
  if ($("#tariff-notes")) $("#tariff-notes").value = tariff.notes || "";
  if ($("#tariff-submit-button")) $("#tariff-submit-button").textContent = translateText("حفظ التعديلات");
  $("#tariff-form-wrap")?.classList.remove("hidden");
  window.scrollTo({ top: $("#tariff-form-wrap").offsetTop - 80, behavior: "smooth" });
}

function cancelTariffEdit() {
  editingTariffId = null;
  $("#tariff-form")?.reset();
  if ($("#tariff-customer")) $("#tariff-customer").disabled = false;
  if ($("#tariff-submit-button")) $("#tariff-submit-button").textContent = translateText("حفظ السعر");
  $("#tariff-form-wrap")?.classList.add("hidden");
}

async function deleteTariff(id) {
  const tariff = (state.tariffs || []).find(t => t.id === id);
  if (!tariff) return;
  if (!window.confirm(`هل أنت متأكد من حذف تسعيرة المسار (${tariff.origin} ← ${tariff.destination}) لشركة ${tariff.customerName}؟`)) {
    return;
  }
  try {
    await apiRequest(`/api/tariffs/${encodeURIComponent(id)}`, { method: "DELETE" });
    await refreshServerState();
    showToast("تم حذف تسعيرة المسار.");
  } catch (error) {
    showToast(error.message, true);
  }
}

function renderInvoices(query = "") {
  const tbody = $("#invoices-rows");
  if (!tbody) return;
  const q = String(query ?? $("#invoice-search")?.value ?? "").trim().toLowerCase();

  const invoices = state.invoices || [];
  const filtered = invoices.filter(inv => {
    if (!q) return true;
    return (
      (inv.invoiceNumber || "").toLowerCase().includes(q) ||
      (inv.customerName || "").toLowerCase().includes(q) ||
      (inv.notes || "").toLowerCase().includes(q) ||
      (inv.lineItems || []).some(item => (item.description || "").toLowerCase().includes(q))
    );
  });

  const totalInvoiced = invoices.reduce((acc, inv) => acc + Number(inv.totalAmount || 0), 0);
  const paidCount = invoices.filter(inv => inv.status === "PAID").length;
  const unbilledCount = state.docs.filter(d => d.billingStatus === "UNBILLED" && !d.cancelledAt).length;

  if ($("#invoices-count")) $("#invoices-count").textContent = invoices.length;
  if ($("#stat-invoice-count")) $("#stat-invoice-count").textContent = invoices.length;
  if ($("#stat-invoice-total")) $("#stat-invoice-total").textContent = `${totalInvoiced.toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س`;
  if ($("#stat-unbilled-count")) $("#stat-unbilled-count").textContent = unbilledCount;
  if ($("#stat-paid-count")) $("#stat-paid-count").textContent = paidCount;
  if ($("#invoices-empty")) $("#invoices-empty").classList.toggle("hidden", filtered.length > 0);

  tbody.innerHTML = filtered.map(inv => {
    const statusPill = inv.status === "PAID"
      ? `<span class="status-pill status-paid">${translateText("مسددة")}</span>`
      : inv.status === "CANCELLED"
      ? `<span class="status-pill status-cancelled">${translateText("ملغاة")}</span>`
      : `<span class="status-pill status-invoiced">${translateText("صادرة")}</span>`;

    const actionButtons = `
      <button class="button button-primary button-small" data-action="print-invoice" data-id="${escapeHtml(inv.id)}">🖨 ${translateText("معاينة وطباعة")}</button>
      ${inv.status === "ISSUED" ? `
        <button class="button button-green button-small" data-action="invoice-paid" data-id="${escapeHtml(inv.id)}">✓ ${translateText("تسجيل سداد")}</button>
        <button class="button button-danger button-small" data-action="invoice-cancel" data-id="${escapeHtml(inv.id)}">✕ ${translateText("إلغاء")}</button>
        <button class="button button-danger button-small" data-action="invoice-delete" data-id="${escapeHtml(inv.id)}">🗑 ${translateText("حذف")}</button>
      ` : ""}
      ${inv.status === "CANCELLED" ? `
        <button class="button button-green button-small" data-action="invoice-restore" data-id="${escapeHtml(inv.id)}">${translateText("استعادة")}</button>
      ` : ""}
      ${inv.status === "PAID" ? `
        <button class="button button-green button-small" data-action="invoice-return-to-issued" data-id="${escapeHtml(inv.id)}">${translateText("إعادة إلى صادرة")}</button>
      ` : ""}
    `;

    return `
      <tr>
        <td><strong>${escapeHtml(inv.invoiceNumber)}</strong></td>
        <td>${escapeHtml(inv.customerName)}</td>
        <td>${formatDate(inv.issueDate)}</td>
        <td><span class="record-count">${inv.tripCount || inv.lineItemCount || 0}</span></td>
        <td>${Number(inv.subtotal).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</td>
        <td>${Number(inv.taxAmount).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</td>
        <td><strong style="color: #059669;">${Number(inv.totalAmount).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</strong></td>
        <td>${statusPill}</td>
        <td>${actionButtons}</td>
      </tr>
    `;
  }).join("");
}

async function deleteInvoice(id) {
  const invoice = (state.invoices || []).find(item => item.id === id);
  if (!invoice || invoice.status !== "ISSUED") return;
  const confirmation = language === "en"
    ? `Delete invoice ${invoice.invoiceNumber}? Its linked trips and empty-return invoices will become unbilled. This cannot be undone.`
    : `هل تريد حذف الفاتورة ${invoice.invoiceNumber}؟ ستعود الرحلات وفواتير إعادة الفارغ المرتبطة إلى غير مفوترة. لا يمكن التراجع عن هذا الإجراء.`;
  if (!window.confirm(confirmation)) return;

  try {
    await apiRequest(`/api/invoices/${encodeURIComponent(id)}`, { method: "DELETE" });
    await refreshServerState();
    showToast("تم حذف الفاتورة الصادرة.");
  } catch (error) {
    showToast(error.message, true);
  }
}

async function restoreInvoice(id) {
  const invoice = (state.invoices || []).find(item => item.id === id);
  if (!invoice || invoice.status !== "CANCELLED") return;
  await updateInvoiceStatus(id, "ISSUED");
}

function openInvoiceWizard(mode) {
  const wizard = $("#invoice-wizard-wrap");
  if (!wizard) return;
  if (!wizard.classList.contains("hidden") && invoiceWizardMode === mode) {
    wizard.classList.add("hidden");
    return;
  }

  invoiceWizardMode = mode;
  wizard.classList.remove("hidden");
  $("#invoice-trips-mode").classList.toggle("hidden", mode !== "trips");
  $("#invoice-manual-mode").classList.toggle("hidden", mode !== "manual");
  $("#invoice-tax-rate-field").classList.toggle("hidden", mode === "manual");
  $("#invoice-wizard-title").textContent = translateText(
    mode === "manual" ? "إصدار فاتورة يدوية من Excel" : "إصدار فاتورة ضريبية لشركة"
  );
  $("#invoice-wizard-description").textContent = translateText(
    mode === "manual"
      ? "اختر الشركة وأدخل بيانات ملف العمليات"
      : "اختر الشركة وحدد الرحلات المكتملة لإدراجها في الفاتورة"
  );
  $("#generate-invoice-button").textContent = translateText(
    mode === "manual" ? "إصدار الفاتورة اليدوية" : "إصدار الفاتورة الضريبية الآن"
  );
  populateInvoiceWizardCustomers();
  if (mode === "trips") renderUnbilledTripsForCustomer($("#invoice-wizard-customer").value);
  calculateInvoiceWizardTotals();
}

function populateInvoiceWizardCustomers() {
  const select = $("#invoice-wizard-customer");
  if (!select) return;
  const customerNames = new Set(
    (state.customers || [])
      .map(customer => customer.name)
      .filter(Boolean)
  );
  state.docs.forEach(doc => {
    if (doc.customerName) customerNames.add(doc.customerName);
  });

  const selectedVal = select.value;
  const options = Array.from(customerNames).sort((a, b) => a.localeCompare(b, "ar")).map(name => {
    const count = state.docs.filter(d =>
      d.customerName === name && d.billingStatus === "UNBILLED" && !d.cancelledAt
    ).length;
    return `<option value="${escapeHtml(name)}">${escapeHtml(name)} (${count} رحلات غير مفوترة)</option>`;
  });
  select.innerHTML = `<option value="">${translateText("-- اختر الشركة لعرض رحلاتها --")}</option>` +
    (options.join("") || `<option value="" disabled>${translateText("لا توجد شركات مسجلة")}</option>`);

  if (selectedVal && customerNames.has(selectedVal)) {
    select.value = selectedVal;
  }
}

function renderUnbilledTripsForCustomer(customerName) {
  const tbody = $("#invoice-unbilled-rows");
  const statusElem = $("#unbilled-selection-status");
  if (!tbody) return;

  if (!customerName) {
    tbody.innerHTML = `<tr><td colspan="9" class="empty-cell">${translateText("يرجى اختيار شركة من القائمة أعلاه")}</td></tr>`;
    if (statusElem) statusElem.textContent = translateText("اختر شركة أعلاه لعرض عملياتها غير المفوترة");
    renderUnbilledEmptyReturnInvoices("");
    calculateInvoiceWizardTotals();
    return;
  }

  const standaloneInvoices = renderUnbilledEmptyReturnInvoices(customerName);
  const unbilledTrips = state.docs.filter(doc =>
    doc.customerName === customerName && doc.billingStatus === "UNBILLED" && !doc.cancelledAt
  );

  if (unbilledTrips.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" class="empty-cell">${translateText("لا توجد رحلات غير مفوترة لهذه الشركة")}</td></tr>`;
    if (statusElem) statusElem.textContent = standaloneInvoices.length
      ? translateText("يوجد فواتير إعادة فارغ غير مرتبطة؛ حدد الفواتير لإصدارها")
      : translateText("لا توجد عمليات بانتظار الفوترة");
    calculateInvoiceWizardTotals();
    return;
  }

  if (statusElem) {
    statusElem.textContent = `${unbilledTrips.length} ${translateText("رحلات متاحة للفوترة — حدد الرحلات لإدراجها")}`;
  }

  tbody.innerHTML = unbilledTrips.map(trip => {
    const tripTypeLabel = trip.tripType === "DOMESTIC" ? "نقل داخلي" : "نقل ميناء";
    const refNumber = trip.declarationNumber || trip.cargoWaybillNumber || trip.documentNumber || "—";
    const cargoLabel = trip.containerNumber || trip.cargoDescription || "—";
    const rateVal = trip.clientRate ? Number(trip.clientRate) : 0;
    const clearanceCost = Number(trip.clearanceInvoiceCost || 0);
    const canAddEmptyReturnInvoice = trip.tripType === "PORT" && Boolean(trip.containerNumber);
    const registeredEmptyReturnInvoices = (state.emptyReturnInvoices || []).filter(invoice =>
      invoice.tripId === trip.tripId && !invoice.tripInvoiceNumber
    );
    const registeredEmptyReturnAmountsCents = registeredEmptyReturnInvoices.map(invoice =>
      Math.round(Number(invoice.invoiceSubtotal || 0) * 100)
    );
    const registeredEmptyReturnTotalCents = registeredEmptyReturnAmountsCents.reduce((sum, amount) => sum + amount, 0);
    const registeredEmptyReturnTotal = registeredEmptyReturnTotalCents / 100;
    const registeredInvoiceNumbers = registeredEmptyReturnInvoices.map(invoice => invoice.invoiceNumber).join("، ");

    return `
      <tr>
        <td><input type="checkbox" class="trip-invoice-check" value="${escapeHtml(trip.tripId)}" data-rate="${rateVal}" data-clearance-cost="${clearanceCost}" data-empty-return-invoice-cost-cents="${registeredEmptyReturnTotalCents}" data-empty-return-invoice-amounts-cents="${registeredEmptyReturnAmountsCents.join(",")}" data-empty-return-invoice-count="${registeredEmptyReturnInvoices.length}" checked></td>
        <td>${formatDate(trip.issuedAt)}</td>
        <td><span class="status-pill ${trip.tripType === "DOMESTIC" ? "status-domestic" : "status-port"}">${translateText(tripTypeLabel)}</span></td>
        <td>${escapeHtml(refNumber)}</td>
        <td>${escapeHtml(cargoLabel)}</td>
        <td>${escapeHtml(trip.origin || "—")} ← ${escapeHtml(trip.destination || "—")}</td>
        <td><strong>${rateVal ? `${rateVal.toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س` : `<span style="color: #b91c1c;">(غير محدد)</span>`}</strong>${clearanceCost ? `<br><small>${translateText("فاتورة الفسح")}: ${clearanceCost.toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</small>` : ""}</td>
        <td>${canAddEmptyReturnInvoice ? registeredEmptyReturnInvoices.length
          ? `<span>${escapeHtml(registeredInvoiceNumbers)}</span>`
          : `<input class="empty-return-invoice-number" type="text" maxlength="80" aria-label="${translateText("رقم فاتورة إعادة الفارغ")} - ${escapeHtml(cargoLabel)}">`
          : "—"}</td>
        <td>${canAddEmptyReturnInvoice ? registeredEmptyReturnInvoices.length
          ? `<strong>${formatCurrency(registeredEmptyReturnTotal)}</strong>`
          : `<input class="empty-return-invoice-amount" type="number" min="0.01" step="0.01" inputmode="decimal" aria-label="${translateText("تكلفة فاتورة إعادة الفارغ قبل الضريبة (ريال)")} - ${escapeHtml(cargoLabel)}">`
          : "—"}</td>
      </tr>
    `;
  }).join("");

  calculateInvoiceWizardTotals();
}

function renderUnbilledEmptyReturnInvoices(customerName) {
  const section = $("#invoice-empty-return-section");
  const tbody = $("#invoice-empty-return-rows");
  const customerId = state.customers.find(customer => customer.name === customerName)?.id;
  const invoices = customerName
    ? (state.emptyReturnInvoices || []).filter(invoice =>
      !invoice.tripId &&
      !invoice.invoiceId &&
      (invoice.customerId === customerId || invoice.customerName === customerName)
    )
    : [];
  const masterCheckbox = $("#invoice-master-empty-return-checkbox");
  if (masterCheckbox) {
    masterCheckbox.checked = invoices.length > 0;
    masterCheckbox.indeterminate = false;
  }
  section.classList.toggle("hidden", invoices.length === 0);
  tbody.innerHTML = invoices.length ? invoices.map(invoice => `
    <tr>
      <td><input type="checkbox" class="standalone-empty-return-check" value="${escapeHtml(invoice.id)}" data-amount="${Math.round(Number(invoice.invoiceSubtotal || 0) * 100)}" checked></td>
      <td>${escapeHtml(invoice.appointmentReferenceNumber || "—")}</td>
      <td>${escapeHtml(invoice.invoiceNumber || "—")}</td>
      <td>${escapeHtml(invoice.invoiceContainerNumber || "—")}</td>
      <td>${formatCurrency(invoice.invoiceSubtotal)}</td>
    </tr>
  `).join("") : `<tr><td colspan="5" class="empty-cell">${translateText("لا توجد فواتير إعادة فارغ غير مفوترة.")}</td></tr>`;
  $("#empty-return-invoice-selection-status").textContent = `${invoices.length} ${translateText("فواتير إعادة فارغ غير مفوترة")}`;
  return invoices;
}

function emptyReturnInvoiceCostCents(checkbox) {
  if (Number(checkbox.dataset.emptyReturnInvoiceCount || 0) > 0) {
    return Number(checkbox.dataset.emptyReturnInvoiceCostCents || 0);
  }
  const amountInput = checkbox.closest("tr").querySelector(".empty-return-invoice-amount");
  return Math.round(Number(amountInput?.value || 0) * 100);
}

function emptyReturnInvoiceTaxCents(checkbox, taxRate) {
  if (Number(checkbox.dataset.emptyReturnInvoiceCount || 0) > 0) {
    return checkbox.dataset.emptyReturnInvoiceAmountsCents.split(",")
      .filter(Boolean)
      .reduce((sum, amountCents) => sum + Math.round(Number(amountCents) * taxRate / 100), 0);
  }
  return Math.round(emptyReturnInvoiceCostCents(checkbox) * taxRate / 100);
}

function calculateInvoiceWizardTotals() {
  const isManual = invoiceWizardMode === "manual";
  const checkedTrips = $$(".trip-invoice-check:checked", $("#invoice-unbilled-rows"));
  const checkedStandaloneInvoices = $$(".standalone-empty-return-check:checked", $("#invoice-empty-return-rows"));
  const standaloneSubtotalCents = checkedStandaloneInvoices.reduce((sum, checkbox) =>
    sum + Number(checkbox.dataset.amount || 0), 0);
  const itemCount = isManual ? manualInvoiceItems.length : checkedTrips.length + checkedStandaloneInvoices.length;
  const subtotalCents = isManual
    ? manualInvoiceItems.reduce((sum, item) => sum + Math.round(Number(item.amount) * 100), 0)
    : checkedTrips.reduce((sum, checkbox) =>
      sum + Math.round(Number(checkbox.dataset.rate || 0) * 100) +
        Math.round(Number(checkbox.dataset.clearanceCost || 0) * 100) +
        emptyReturnInvoiceCostCents(checkbox), 0) + standaloneSubtotalCents;
  const subtotal = subtotalCents / 100;
  const taxRateValue = $("#invoice-wizard-tax-rate")?.value.trim();
  const taxRate = taxRateValue === "" ? 15 : Number(taxRateValue);
  const validTaxRate = isManual || (Number.isFinite(taxRate) && taxRate >= 0 && taxRate <= 100);
  const taxAmountCents = isManual
    ? manualInvoiceItems.reduce((sum, item) =>
      sum + Math.round(Number(item.taxAmount) * 100), 0)
    : checkedTrips.reduce((sum, checkbox) => {
      const freightCents = Math.round(Number(checkbox.dataset.rate || 0) * 100);
      const clearanceCents = Math.round(Number(checkbox.dataset.clearanceCost || 0) * 100);
      return sum + Math.round(freightCents * taxRate / 100) +
        Math.round(clearanceCents * taxRate / 100) +
        emptyReturnInvoiceTaxCents(checkbox, taxRate);
    }, 0) + checkedStandaloneInvoices.reduce((sum, checkbox) =>
      sum + Math.round(Number(checkbox.dataset.amount || 0) * taxRate / 100), 0);
  const taxAmount = taxAmountCents / 100;
  const total = (subtotalCents + taxAmountCents) / 100;

  if ($("#invoice-calc-subtotal")) $("#invoice-calc-subtotal").textContent = `${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س`;
  if ($("#invoice-calc-tax")) {
    const taxDetails = isManual ? "" : ` (${taxRate}%)`;
    $("#invoice-calc-tax").textContent = `${taxAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س${taxDetails}`;
  }
  if ($("#invoice-calc-total")) $("#invoice-calc-total").textContent = `${total.toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س`;

  if ($("#generate-invoice-button")) {
    $("#generate-invoice-button").disabled = itemCount === 0 ||
      !$("#invoice-wizard-customer").value ||
      !validTaxRate ||
      total > 9999999999.99;
  }
}

function renderManualInvoiceItems() {
  const tbody = $("#manual-invoice-rows");
  if (!tbody) return;
  if (!manualInvoiceItems.length) {
    tbody.innerHTML = `<tr><td colspan="10" class="empty-cell">${translateText("ارفع ملف Excel لمعاينة العمليات")}</td></tr>`;
    return;
  }
  tbody.innerHTML = manualInvoiceItems.map((item, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${escapeHtml(item.description)}</td>
      <td>${escapeHtml(item.fromTo || "—")}</td>
      <td>${escapeHtml(item.unit)}</td>
      <td>${Number(item.quantity).toLocaleString("en-US", { maximumFractionDigits: 3 })}</td>
      <td>${Number(item.unitPrice).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</td>
      <td>${Number(item.amount).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</td>
      <td>${Number(item.taxRate).toLocaleString("en-US", { maximumFractionDigits: 2 })}%</td>
      <td>${Number(item.taxAmount).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</td>
      <td>${Number(item.totalAmount).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</td>
    </tr>
  `).join("");
}

function formatCompanyAddress(company) {
  if (!company) return "—";
  const addressParts = [
    company.buildingNumber,
    company.street,
    company.district,
    company.city,
    company.postalCode,
    company.additionalAddress
  ].filter(Boolean);
  return addressParts.length ? addressParts.join(" - ") : company.address || "—";
}

async function previewManualInvoiceFile(event) {
  const input = event.currentTarget;
  const file = input.files?.[0];
  if (!file) return;
  manualInvoiceItems = [];
  renderManualInvoiceItems();
  calculateInvoiceWizardTotals();
  const status = $("#manual-invoice-file-status");
  if (!file.name.toLowerCase().endsWith(".xlsx")) {
    input.value = "";
    status.textContent = translateText("اختر ملف Excel بصيغة .xlsx.");
    return showToast("اختر ملف Excel بصيغة .xlsx.", true);
  }
  if (file.size > 3 * 1024 * 1024) {
    input.value = "";
    status.textContent = translateText("حجم ملف Excel يجب ألا يتجاوز 3 MB.");
    return showToast("حجم ملف Excel يجب ألا يتجاوز 3 MB.", true);
  }

  input.disabled = true;
  status.textContent = translateText("جارٍ معاينة العمليات...");
  try {
    const data = await readFileAsBase64(file);
    const result = await apiRequest("/api/invoices/manual/preview", {
      method: "POST",
      body: { fileName: file.name, data }
    });
    manualInvoiceItems = result.items;
    renderManualInvoiceItems();
    status.textContent = `${manualInvoiceItems.length} ${translateText("عملية جاهزة للفوترة.")}`;
    calculateInvoiceWizardTotals();
  } catch (error) {
    input.value = "";
    status.textContent = error.message;
    showToast(error.message, true);
  } finally {
    input.disabled = false;
  }
}

async function handleGenerateInvoice() {
  const customerName = $("#invoice-wizard-customer")?.value;
  if (!customerName) return showToast("اختر الشركة أولاً.", true);

  const selectedTrips = $$(".trip-invoice-check:checked", $("#invoice-unbilled-rows")).map(cb => cb.value);
  const selectedEmptyReturnInvoiceIds = $$(".standalone-empty-return-check:checked", $("#invoice-empty-return-rows"))
    .map(checkbox => checkbox.value);
  if (selectedTrips.length === 0 && selectedEmptyReturnInvoiceIds.length === 0) {
    return showToast("حدد رحلة أو فاتورة إعادة فارغ واحدة على الأقل لإصدار الفاتورة.", true);
  }
  const selectedCheckboxes = $$(".trip-invoice-check:checked", $("#invoice-unbilled-rows"));
  const emptyReturnInvoices = [];
  for (const checkbox of selectedCheckboxes) {
    const row = checkbox.closest("tr");
    const amountInput = row.querySelector(".empty-return-invoice-amount");
    const invoiceNumberInput = row.querySelector(".empty-return-invoice-number");
    if (!amountInput || !invoiceNumberInput) continue;
    const amount = amountInput.value.trim();
    const invoiceNumber = invoiceNumberInput.value.trim();
    if (!amount && invoiceNumber) {
      return showToast("أدخل مبلغ فاتورة إعادة الفارغ أو امسح رقمها.", true);
    }
    if (amount) {
      if (!/^\d{1,10}(?:\.\d{1,2})?$/.test(amount) || Number(amount) <= 0) {
        return showToast("أدخل مبلغاً صحيحاً لفاتورة إعادة الفارغ.", true);
      }
      emptyReturnInvoices.push({ tripId: checkbox.value, invoiceNumber, amount });
    }
  }

  const taxRate = Number($("#invoice-wizard-tax-rate")?.value || 15);
  const notes = $("#invoice-wizard-notes")?.value.trim() || "";
  const customInvoiceNumber = $("#invoice-wizard-number")?.value.trim() || undefined;

  try {
    const created = await apiRequest("/api/invoices", {
      method: "POST",
      body: {
        customerName,
        tripIds: selectedTrips,
        emptyReturnInvoiceIds: selectedEmptyReturnInvoiceIds,
        emptyReturnInvoices,
        taxRate,
        notes,
        customInvoiceNumber
      }
    });

    $("#invoice-wizard-wrap").classList.add("hidden");
    await refreshServerState();
    showToast("تم إصدار الفاتورة الضريبية بنجاح!");
    openPrintableInvoice(created.id);
  } catch (error) {
    showToast(error.message, true);
  }
}

async function handleGenerateManualInvoice() {
  const customerName = $("#invoice-wizard-customer")?.value;
  if (!customerName) return showToast("اختر الشركة أولاً.", true);
  if (!manualInvoiceItems.length) return showToast("ارفع ملف Excel صحيحاً قبل إصدار الفاتورة.", true);

  const notes = $("#invoice-wizard-notes").value.trim();
  const customInvoiceNumber = $("#invoice-wizard-number").value.trim() || undefined;

  try {
    const created = await apiRequest("/api/invoices/manual", {
      method: "POST",
      body: {
        customerName,
        items: manualInvoiceItems.map(({ description, fromTo, unit, quantity, unitPrice, taxRate }) => ({
          description,
          fromTo,
          unit,
          quantity,
          unitPrice,
          taxRate
        })),
        notes,
        customInvoiceNumber
      }
    });
    $("#invoice-wizard-wrap").classList.add("hidden");
    $("#manual-invoice-file").value = "";
    $("#manual-invoice-file-status").textContent = translateText("استخدم ورقة Excel الأولى، وبحد أقصى 500 عملية و3 MB.");
    manualInvoiceItems = [];
    renderManualInvoiceItems();
    await refreshServerState();
    showToast("تم إصدار الفاتورة اليدوية بنجاح.");
    openPrintableInvoice(created.id);
  } catch (error) {
    showToast(error.message, true);
  }
}

function handleGenerateSelectedInvoice() {
  return invoiceWizardMode === "manual"
    ? handleGenerateManualInvoice()
    : handleGenerateInvoice();
}

function paginateInvoiceForPrinting(printCopy) {
  const firstSheet = printCopy.querySelector(".inv-print-sheet");
  const invoiceTable = firstSheet?.querySelector(".inv-table");
  const rows = Array.from(invoiceTable?.tBodies[0]?.rows || []);
  const rowsPerPage = 10;
  if (!firstSheet || !invoiceTable || rows.length <= rowsPerPage) return;

  const background = firstSheet.querySelector(".stationery-background");
  const header = firstSheet.querySelector(".inv-header");
  const parties = firstSheet.querySelector(".inv-parties");
  const totals = firstSheet.querySelector(".inv-totals-box");
  const footer = firstSheet.querySelector(".inv-footer");
  const pages = [];

  for (let start = 0; start < rows.length; start += rowsPerPage) {
    const end = Math.min(start + rowsPerPage, rows.length);
    const page = firstSheet.cloneNode(false);
    if (background) page.appendChild(background.cloneNode(true));
    if (header) page.appendChild(header.cloneNode(true));
    if (start === 0 && parties) page.appendChild(parties.cloneNode(true));

    const pageTable = invoiceTable.cloneNode(true);
    pageTable.tBodies[0].replaceChildren(...rows.slice(start, end).map(row => row.cloneNode(true)));
    page.appendChild(pageTable);

    if (end === rows.length) {
      if (totals) page.appendChild(totals.cloneNode(true));
      if (footer) page.appendChild(footer.cloneNode(true));
    }
    pages.push(page);
  }

  printCopy.replaceChildren(...pages);
}

function openPrintableInvoice(invoiceId) {
  const inv = (state.invoices || []).find(i => i.id === invoiceId);
  if (!inv) return showToast("تعذر العثور على الفاتورة.", true);

  currentPrintableInvoiceId = invoiceId;
  const printArea = $("#printable-invoice-area");
  if (!printArea) return;

  const supplier = state.supplierCompany;
  const supplierAddress = formatCompanyAddress(supplier);
  const trips = inv.trips || [];
  const savedLineItems = inv.lineItems || [];
  const isEmptyReturnItem = item =>
    item.unit === "فاتورة إعادة الفارغ" && String(item.description).includes("إعادة الفارغ");
  const emptyReturnItems = savedLineItems.filter(isEmptyReturnItem);
  const lineItems = savedLineItems.filter(item => !isEmptyReturnItem(item));
  if (emptyReturnItems.length) {
    const quantity = emptyReturnItems.reduce((sum, item) => sum + Number(item.quantity || 1), 0);
    const amountCents = emptyReturnItems.reduce((sum, item) => sum + Math.round(Number(item.amount) * 100), 0);
    const taxAmountCents = emptyReturnItems.reduce((sum, item) => sum + Math.round(Number(item.taxAmount) * 100), 0);
    const totalAmountCents = emptyReturnItems.reduce((sum, item) => sum + Math.round(Number(item.totalAmount) * 100), 0);
    lineItems.push({
      description: "تكلفة فواتير إعادة الفارغ",
      fromTo: "",
      unit: "فاتورة إعادة الفارغ",
      quantity,
      unitPrice: quantity ? amountCents / 100 / quantity : 0,
      amount: amountCents / 100,
      taxRate: Number(emptyReturnItems[0].taxRate),
      taxAmount: taxAmountCents / 100,
      totalAmount: totalAmountCents / 100
    });
  }
  const taxRate = Number(inv.taxRate || 15);
  const tripRowsHtml = trips.flatMap(trip => {
    const tripTypeLabel = trip.tripType === "DOMESTIC" ? "نقل داخلي" : "نقل ميناء";
    const refNumber = trip.declarationNumber || trip.cargoWaybillNumber || trip.documentNumber || "—";
    const cargoLabel = trip.containerNumber || trip.cargoDescription || "—";
    const rateVal = trip.clientRate ? Number(trip.clientRate) : 0;
    const fromTo = `من ${escapeHtml(trip.origin || trip.port || "—")} إلى ${escapeHtml(trip.destination || "—")}`;
    return [{
      description: `${tripTypeLabel} - ${escapeHtml(refNumber)} - ${escapeHtml(cargoLabel)}`,
      fromTo,
      unit: "عدد",
      quantity: 1,
      unitPrice: rateVal,
      amount: rateVal,
      taxRate,
      taxAmount: Math.round(rateVal * 100 * taxRate / 100) / 100,
      totalAmount: Math.round(rateVal * 100 * (1 + taxRate / 100)) / 100
    }];
  });
  const invoiceRows = [
    ...tripRowsHtml,
    ...lineItems.map(item => ({
      description: escapeHtml(item.description),
      fromTo: escapeHtml(item.fromTo || "—"),
      unit: escapeHtml(item.unit),
      quantity: Number(item.quantity),
      unitPrice: Number(item.unitPrice),
      amount: Number(item.amount),
      taxRate: Number(item.taxRate),
      taxAmount: Number(item.taxAmount),
      totalAmount: Number(item.totalAmount)
    }))
  ];
  const rowsHtml = invoiceRows.map((row, idx) => {
    return `
      <tr>
        <td style="text-align: center;">${idx + 1}</td>
        <td>${row.description}</td>
        <td>${row.fromTo}</td>
        <td class="inv-number">${row.unit}</td>
        <td class="inv-number">${row.quantity.toLocaleString("en-US", { maximumFractionDigits: 3 })}</td>
        <td class="inv-number">${row.unitPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
        <td class="inv-number">${row.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
        <td class="inv-number">${row.taxRate.toLocaleString("en-US", { maximumFractionDigits: 2 })}%</td>
        <td class="inv-number">${row.taxAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
        <td class="inv-number">${row.totalAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
      </tr>
    `;
  }).join("");

  printArea.innerHTML = `
    <div class="inv-print-sheet">
    <img class="stationery-background" src="assets/north-world-print-template.jpeg" alt="" aria-hidden="true">
    <div class="inv-header">
      <div class="inv-meta">
        <h2 class="inv-title">فاتورة ضريبية | Tax Invoice</h2>
        <div>Invoice No. / رقم الفاتورة: <strong>${escapeHtml(inv.invoiceNumber)}</strong></div>
        <div>Invoice Date / تاريخ الفاتورة: <strong>${formatDate(inv.issueDate)}</strong></div>
        <div>Status / الحالة: <strong>${inv.status === "PAID" ? "مدفوعة / PAID" : "صادرة / ISSUED"}</strong></div>
      </div>
    </div>

    <div class="inv-parties">
      <div class="inv-party supplier-party">
        <div class="party-title">معلومات المورد | Supplier</div>
        <div class="party-name">${escapeHtml(supplier?.name || "بيانات الشركة غير مسجلة")}</div>
        <div>VAT / الرقم الضريبي: ${escapeHtml(supplier?.taxNumber || "—")}</div>
        <div>CR / السجل التجاري: ${escapeHtml(supplier?.commercialRegistration || "—")}</div>
        <div>${escapeHtml(supplierAddress)}</div>
        <div>${escapeHtml(supplier?.country || "—")}</div>
        <div>${escapeHtml([supplier?.phone, supplier?.email].filter(Boolean).join(" / ") || "—")}</div>
      </div>
      <div class="inv-party customer-party">
        <div class="party-title">معلومات العميل | Customer</div>
        <div class="party-name">${escapeHtml(inv.customerName)}</div>
        <div>VAT / الرقم الضريبي: ${escapeHtml(inv.customerTaxNumber || "—")}</div>
        <div>CR / السجل التجاري: ${escapeHtml(inv.customerCommercialRegistration || "—")}</div>
        <div>${escapeHtml([inv.customerBuildingNumber, inv.customerStreet, inv.customerDistrict, inv.customerCity, inv.customerPostalCode].filter(Boolean).join(" - ") || inv.customerAddress || "—")}</div>
        <div>${escapeHtml(inv.customerCountry || "Saudi Arabia")}</div>
      </div>
    </div>

    <table class="inv-table">
      <thead>
        <tr>
          <th style="text-align: center;">#</th>
          <th><span class="inv-th-ar">الوصف</span><span class="inv-th-en">Description</span></th>
          <th><span class="inv-th-ar">من - إلى</span><span class="inv-th-en">FROM - TO</span></th>
          <th><span class="inv-th-ar">الوحدة</span><span class="inv-th-en">Unit</span></th>
          <th><span class="inv-th-ar">الكمية</span><span class="inv-th-en">Qty</span></th>
          <th><span class="inv-th-ar">السعر</span><span class="inv-th-en">Price</span></th>
          <th><span class="inv-th-ar">الإجمالي قبل الضريبة</span><span class="inv-th-en">Total Excl. VAT</span></th>
          <th><span class="inv-th-ar">نسبة الضريبة</span><span class="inv-th-en">VAT %</span></th>
          <th><span class="inv-th-ar">مبلغ الضريبة</span><span class="inv-th-en">VAT Amount</span></th>
          <th><span class="inv-th-ar">الإجمالي</span><span class="inv-th-en">Total</span></th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div class="inv-totals-box">
      <div class="inv-qr-block">
        <div class="inv-qr-placeholder">QR</div>
        <small>رمز الفاتورة الضريبية</small>
      </div>
      <table class="inv-totals-table">
        <tr>
          <td>المجموع قبل الضريبة:</td>
          <td style="text-align: left; font-weight: 700;">${Number(inv.subtotal).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</td>
        </tr>
        <tr>
          <td>ضريبة القيمة المضافة${lineItems.length ? ":" : ` (${inv.taxRate}%):`}</td>
          <td style="text-align: left; font-weight: 700;">${Number(inv.taxAmount).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</td>
        </tr>
        <tr class="grand-total">
          <td>الإجمالي النهائي المستحق:</td>
          <td style="text-align: left;">${Number(inv.totalAmount).toLocaleString("en-US", { minimumFractionDigits: 2 })} ر.س</td>
        </tr>
      </table>
    </div>

    ${inv.notes ? `<div style="margin-bottom: 1.5rem; padding: 10px; background: #f8fafc; border-radius: 6px;"><strong>ملاحظات:</strong> ${escapeHtml(inv.notes)}</div>` : ""}

    <div class="inv-footer">
      <div>
        <strong>الشروط والأحكام:</strong><br>
        • هذه الفاتورة صادرة إلكترونياً من نظام عالم الشمال لإدارة النقل.<br>
        • يرجى سداد المبلغ المستحق عبر الحساب البنكي المعتمد للمؤسسة.
      </div>
      <div class="inv-signature-block">
        <div class="inv-signature-line"></div>
        <div>الختم والتوقيع المعتمد</div>
      </div>
    </div>
    </div>
  `;

  $("#invoice-modal")?.classList.remove("hidden");
  const printCopy = $("#printable-invoice-print-copy");
  if (printCopy) printCopy.innerHTML = printArea.innerHTML;

  apiRequest(`/api/invoices/${encodeURIComponent(invoiceId)}/qr`)
    .then(qr => {
      const qrHtml = `<img class="inv-qr-image" src="${escapeHtml(qr.dataUrl)}" alt="QR invoice code">`;
      printArea.querySelector(".inv-qr-placeholder")?.replaceWith(
        (() => {
          const template = document.createElement("template");
          template.innerHTML = qrHtml;
          return template.content.firstElementChild;
        })()
      );
      if (printCopy) {
        printCopy.querySelector(".inv-qr-placeholder")?.replaceWith(
          (() => {
            const template = document.createElement("template");
            template.innerHTML = qrHtml;
            return template.content.firstElementChild;
          })()
        );
      }
    })
    .catch(error => {
      showToast(`تعذر تحميل رمز QR للفاتورة: ${error.message}`, true);
    });
}

async function updateInvoiceStatus(invoiceId, newStatus) {
  const invoice = (state.invoices || []).find(item => item.id === invoiceId);
  if (!invoice) return showToast("تعذر العثور على الفاتورة.", true);
  const confirmation = language === "en"
    ? newStatus === "PAID"
      ? `Confirm recording invoice ${invoice.invoiceNumber} as paid?`
      : newStatus === "CANCELLED"
        ? `Cancel invoice ${invoice.invoiceNumber}? Its linked trips and empty-return invoices will become unbilled.`
        : invoice.status === "PAID"
          ? `Return invoice ${invoice.invoiceNumber} to issued status? This only reverses the payment status recorded here; it does not reverse a bank transfer.`
          : `Restore invoice ${invoice.invoiceNumber} to issued status?`
    : newStatus === "PAID"
      ? `هل تؤكد تسجيل الفاتورة ${invoice.invoiceNumber} كمسددة؟`
      : newStatus === "CANCELLED"
        ? `هل تريد إلغاء الفاتورة ${invoice.invoiceNumber}؟ ستعود الرحلات وفواتير إعادة الفارغ المرتبطة إلى غير مفوترة.`
        : invoice.status === "PAID"
          ? `هل تريد إعادة الفاتورة ${invoice.invoiceNumber} إلى صادرة؟ سيُلغى تسجيل السداد في النظام فقط، ولن يتأثر أي تحويل بنكي.`
          : `هل تريد استعادة الفاتورة ${invoice.invoiceNumber} إلى حالة صادرة؟`;
  if (!window.confirm(confirmation)) return;

  try {
    await apiRequest(`/api/invoices/${encodeURIComponent(invoiceId)}/status`, {
      method: "PATCH",
      body: { status: newStatus }
    });
    await refreshServerState();
    showToast(newStatus === "PAID"
      ? "تم تسجيل سداد الفاتورة بنجاح."
      : newStatus === "ISSUED"
        ? "تمت استعادة الفاتورة وإعادتها إلى حالة صادرة."
        : "تم تحديث حالة الفاتورة.");
  } catch (error) {
    showToast(error.message, true);
  }
}

function init() {
  $$(".nav-group").forEach(group => {
    group.classList.remove("open");
    group.querySelector("[data-nav-group-toggle]")
      ?.setAttribute("aria-expanded", "false");
  });
  updateTodayLabel();
  populatePortFilter();
  populateTruckDriverOptions();
  populateIssueOptions();
  renderDashboard();
  renderFasahResults("");
  renderArchive("");
  renderReports();
  populateCustomerDatalist();
  populateDomesticOptions();
  renderDomesticTrips();
  renderTariffs();
  renderInvoices();
  populateInvoiceWizardCustomers();

  document.addEventListener("click", event => {
    const languageButton = event.target.closest("[data-language-toggle]");
    if (languageButton) {
      setLanguage(language === "ar" ? "en" : "ar");
      return;
    }
    const navGroupToggle = event.target.closest("[data-nav-group-toggle]");
    if (navGroupToggle) {
      const group = navGroupToggle.closest(".nav-group");
      const open = group.classList.toggle("open");
      navGroupToggle.setAttribute("aria-expanded", String(open));
      return;
    }
    const driverTab = event.target.closest("[data-driver-tab]");
    if (driverTab) return showDriverTab(driverTab.dataset.driverTab);
    const nav = event.target.closest("[data-view]");
    if (nav) return switchView(nav.dataset.view);
    const go = event.target.closest("[data-go]");
    if (go) {
      if (go.dataset.go === "new-transport") return openNewTransportDialog(go);
      return switchView(go.dataset.go);
    }
    if (event.target.closest("#close-new-transport-dialog, #cancel-new-transport-dialog")) {
      return closeNewTransportDialog();
    }
    const newTransportType = event.target.closest("[data-new-transport-type]");
    if (newTransportType) {
      newTransportDialogReturnFocus = null;
      closeNewTransportDialog();
      return switchView(newTransportType.dataset.newTransportType === "port" ? "fasah" : "domestic");
    }
    const importTemplate = event.target.closest("[data-import-template]");
    if (importTemplate) return downloadImportTemplate(importTemplate.dataset.importTemplate);
    const action = event.target.closest("[data-action]");
    if (!action) return;
    if (action.dataset.action === "pdf") printDocument(action.dataset.id);
    if (action.dataset.action === "archive") {
      switchView("archive");
      $("#archive-query").value = state.docs.find(doc => doc.id === action.dataset.id)?.documentNumber || "";
      renderArchive($("#archive-query").value);
    }
    if (action.dataset.action === "issue-clearance") {
      populateIssueOptions(action.dataset.id);
      switchView("issue");
      $("#issue-clearance").value = action.dataset.id;
      renderSelectedClearance();
      matchIssueDriverToSelectedClearance();
    }
    if (action.dataset.action === "edit-clearance") beginClearanceEdit(action.dataset.id);
    if (action.dataset.action === "edit-fasah-appointment") beginFasahAppointmentEdit(action.dataset.id);
    if (action.dataset.action === "delete-fasah-appointment") deleteFasahAppointment(action.dataset.id);
    if (action.dataset.action === "link-empty-return-trip") linkEmptyReturnTrip(action.dataset.id);
    if (action.dataset.action === "edit-empty-return-invoice") beginEmptyReturnInvoiceEdit(action.dataset.id);
    if (action.dataset.action === "delete-empty-return-invoice") deleteEmptyReturnInvoice(action.dataset.id);
    if (action.dataset.action === "use-fasah-appointment") prepareTripFromFasahAppointment(action.dataset.id);
    if (action.dataset.action === "return") {
      const eir = action.closest(".archive-card")?.querySelector("[data-return-eir]")?.value || "";
      recordReturn(action.dataset.id, eir);
    }
    if (action.dataset.action === "complete-tracked-trip") {
      const eir = action.closest(".tracking-card")?.querySelector("[data-tracking-eir]")?.value || "";
      recordReturn(action.dataset.id, eir);
    }
    if (action.dataset.action === "cancel-tracked-trip") cancelTrackedTrip(action.dataset.id);
    if (action.dataset.action === "driver-return") recordReturn(action.dataset.id);
    if (action.dataset.action === "accept-trip") acceptDriverTrip(action.dataset.id);
    if (action.dataset.action === "advance-trip") advanceDriverTrip(action.dataset.id);
    if (action.dataset.action === "complete-trip") {
      const eir = action.closest(".driver-trip-card").querySelector("[data-eir-value]").value;
      advanceDriverTrip(action.dataset.id, eir);
    }
    if (action.dataset.action === "delete-truck") deleteTruck(action.dataset.id);
    if (action.dataset.action === "delete-driver") deleteDriver(action.dataset.id);
    if (action.dataset.action === "edit-truck") beginTruckEdit(action.dataset.id);
    if (action.dataset.action === "edit-driver") beginDriverEdit(action.dataset.id);
    if (action.dataset.action === "edit-account") beginAccountEdit(action.dataset.id);
    if (action.dataset.action === "edit-trip-expense") beginTripExpenseEdit(action.dataset.id);
    if (action.dataset.action === "delete-trip-expense") deleteTripExpense(action.dataset.id);
    if (action.dataset.action === "edit-domestic-trip") beginDomesticTripEdit(action.dataset.id);
    if (action.dataset.action === "delete-domestic-trip") deleteDomesticTrip(action.dataset.id);
    if (action.dataset.action === "send-domestic-trip") sendDomesticTrip(action.dataset.id);
    if (action.dataset.action === "edit-tariff") editTariff(action.dataset.id);
    if (action.dataset.action === "delete-tariff") deleteTariff(action.dataset.id);
    if (action.dataset.action === "edit-company") editCompany(action.dataset.id);
    if (action.dataset.action === "delete-company") deleteCompany(action.dataset.id);
    if (action.dataset.action === "print-invoice") openPrintableInvoice(action.dataset.id);
    if (action.dataset.action === "invoice-paid") updateInvoiceStatus(action.dataset.id, "PAID");
    if (action.dataset.action === "invoice-cancel") updateInvoiceStatus(action.dataset.id, "CANCELLED");
    if (action.dataset.action === "invoice-delete") deleteInvoice(action.dataset.id);
    if (action.dataset.action === "invoice-restore") restoreInvoice(action.dataset.id);
    if (action.dataset.action === "invoice-return-to-issued") updateInvoiceStatus(action.dataset.id, "ISSUED");
  });
  $("#new-transport-dialog").addEventListener("close", () => {
    if (newTransportDialogReturnFocus?.isConnected) newTransportDialogReturnFocus.focus();
    newTransportDialogReturnFocus = null;
  });
  $("#new-transport-dialog").addEventListener("click", event => {
    if (event.target === event.currentTarget) closeNewTransportDialog();
  });
  $("#fasah-search-form").addEventListener("submit", event => {
    event.preventDefault();
    renderFasahResults($("#fasah-query").value);
    renderFasahAppointments();
  });
  $("#pdf-merge-form").addEventListener("submit", handlePdfMerge);
  $("#pdf-split-form").addEventListener("submit", handlePdfSplit);
  $("#pdf-word-form").addEventListener("submit", handlePdfToWord);
  $("#pdf-edit-form").addEventListener("submit", handlePdfEditorSubmit);
  $("#pdf-edit-file").addEventListener("change", handlePdfEditorFileChange);
  $("#pdf-edit-page").addEventListener("change", handlePdfEditorPageChange);
  $("#pdf-edit-preview-canvas").addEventListener("click", setPdfEditorPosition);
  ["pdf-edit-text", "pdf-edit-x", "pdf-edit-y", "pdf-edit-font-size", "pdf-edit-color"].forEach(id => {
    $(`#${id}`).addEventListener("input", updatePdfEditorTextOverlay);
  });
  $("#fasah-pdf-extract-form").addEventListener("submit", handleFasahPdfPreview);
  $("#fasah-appointment-review-form").addEventListener("submit", handleFasahAppointmentSave);
  $("#fasah-appointment-cancel").addEventListener("click", cancelFasahAppointmentPreview);
  $("#empty-return-pdf-form").addEventListener("submit", handleEmptyReturnPdfPreview);
  $("#empty-return-review-form").addEventListener("submit", handleEmptyReturnSave);
  $("#empty-return-cancel-review").addEventListener("click", cancelEmptyReturnReview);
  $("#empty-return-review-form").addEventListener("input", updateEmptyReturnMismatchNotice);
  $("#empty-return-review-form").addEventListener("change", event => {
    updateEmptyReturnMismatchNotice();
    if (event.target.name === "invoiceContainerNumber") {
      updateEmptyReturnCustomerFromContainer();
      updateEmptyReturnMismatchNotice();
    }
    if (event.target.name === "appointmentDriverMobileNumber") updateEmptyReturnDriverFromPhone();
    if (event.target.id === "empty-return-trip-select") updateEmptyReturnCustomerFromTrip();
  });
  $("#clearance-form").addEventListener("submit", handleClearanceSubmit);
  $("#clearance-fetch-latest-pdf").addEventListener("click", fillClearanceFromLatestPdf);
  $("#clearance-port").addEventListener("input", updateClearancePortCity);
  $("#clearance-status").addEventListener("change", updateClearanceConfirmation);
  $("#issue-clearance").addEventListener("change", () => {
    renderSelectedClearance();
    matchIssueDriverToSelectedClearance();
  });
  $("#issue-truck").addEventListener("change", () => syncIssueTruckDriver("truck"));
  $("#issue-driver").addEventListener("change", () => syncIssueTruckDriver("driver"));
  $("#transport-attachments").addEventListener("change", event =>
    extractTransportDocumentReference(event.currentTarget)
  );
  $("#issue-form").addEventListener("submit", issueDocument);
  $("#truck-filter").addEventListener("input", renderFleet);
  $("#driver-filter").addEventListener("input", renderDrivers);
  $("#tracking-query").addEventListener("input", renderTripTracking);
  $("#tracking-filter").addEventListener("change", renderTripTracking);
  $("#refresh-tracking").addEventListener("click", () => refreshTracking(true));
  $("#archive-query").addEventListener("input", event => renderArchive(event.target.value));
  ["archive-from", "archive-to", "archive-clearance-from", "archive-clearance-to", "archive-customer", "archive-sort"].forEach(id => {
    const eventName = id === "archive-customer" ? "input" : "change";
    $(`#${id}`).addEventListener(eventName, () => renderArchive($("#archive-query").value));
  });
  $("#archive-select-all").addEventListener("change", event => {
    const visibleTrips = getFilteredArchiveDocs($("#archive-query").value);
    if (event.target.checked) {
      visibleTrips.forEach(doc => selectedArchiveTripIds.add(doc.tripId));
    } else {
      visibleTrips.forEach(doc => selectedArchiveTripIds.delete(doc.tripId));
    }
    renderArchive($("#archive-query").value);
  });
  $("#archive-results").addEventListener("change", event => {
    const checkbox = event.target.closest("[data-archive-select]");
    if (!checkbox) return;
    if (checkbox.checked) selectedArchiveTripIds.add(checkbox.dataset.id);
    else selectedArchiveTripIds.delete(checkbox.dataset.id);
    updateArchiveSelectionControls();
  });
  $("#archive-export-pdf").addEventListener("click", exportSelectedArchivePdf);
  $("#truck-form").addEventListener("submit", handleTruckSubmit);
  $("#driver-form").addEventListener("submit", handleDriverSubmit);
  $("#toggle-truck-form").addEventListener("click", () => {
    if (editingTruckId) cancelTruckEdit();
    else $("#truck-form-wrap").classList.toggle("hidden");
  });
  $("#toggle-clearance-form").addEventListener("click", () => {
    if (editingClearanceId) return cancelClearanceEdit();
    pendingFasahAppointmentId = null;
    $("#clearance-declaration-field").classList.remove("hidden");
    $("#clearance-form-wrap").classList.toggle("hidden");
    updateClearanceConfirmation();
  });
  $("#cancel-clearance-edit").addEventListener("click", cancelClearanceEdit);
  $("#export-clearances-excel").addEventListener("click", exportClearancesExcel);
  $("#toggle-driver-form").addEventListener("click", () => {
    if (editingDriverId) cancelDriverEdit();
    else $("#driver-form-wrap").classList.toggle("hidden");
  });
  $("#import-trucks-button").addEventListener("click", () => $("#import-trucks-file").click());
  $("#import-drivers-button").addEventListener("click", () => $("#import-drivers-file").click());
  $("#import-trucks-file").addEventListener("change", event => importSpreadsheet("trucks", event.currentTarget));
  $("#import-drivers-file").addEventListener("change", event => importSpreadsheet("drivers", event.currentTarget));
  $("#cancel-truck-edit").addEventListener("click", cancelTruckEdit);
  $("#cancel-driver-edit").addEventListener("click", cancelDriverEdit);
  $("#truck-rows").addEventListener("change", async event => {
    if (event.target.matches(".truck-select")) {
      if (event.target.checked) selectedTruckIds.add(event.target.dataset.id);
      else selectedTruckIds.delete(event.target.dataset.id);
      updateBulkControls("trucks", $$(".truck-select", $("#truck-rows")).map(item => item.dataset.id));
      return;
    }
    const truck = truckById(event.target.dataset.id);
    if (!truck) return;
    if (event.target.matches(".truck-status")) {
      if (state.docs.some(doc => doc.truckId === truck.id && ["PENDING", "DRAFT"].includes(doc.requestStatus)) && event.target.value !== "ASSIGNED") {
        renderFleet();
        return showToast("لا يمكن تغيير حالة شاحنة مرتبطة بطلب بانتظار قبول السائق.", true);
      }
      try {
        await apiRequest(`/api/trucks/${encodeURIComponent(truck.id)}`, {
          method: "PATCH",
          body: { status: event.target.value }
        });
        await refreshServerState();
        showToast("تم تحديث حالة السيارة.");
      } catch (error) {
        await refreshServerState();
        showToast(error.message, true);
      }
    } else if (event.target.matches(".truck-driver")) {
      if (state.docs.some(doc => doc.truckId === truck.id && ["PENDING", "DRAFT"].includes(doc.requestStatus))) {
        renderFleet();
        return showToast("لا يمكن تغيير سائق الشاحنة قبل قبول الطلب أو إلغائه.", true);
      }
      const driver = driverById(event.target.value);
      if (event.target.value && !driver) return showToast("تعذر العثور على السائق المحدد.", true);
      try {
        await apiRequest(`/api/trucks/${encodeURIComponent(truck.id)}`, {
          method: "PATCH",
          body: { driverId: event.target.value || null }
        });
        await refreshServerState();
        showToast("تم تحديث السائق المعيّن للسيارة.");
      } catch (error) {
        await refreshServerState();
        showToast(error.message, true);
      }
    } else {
      return;
    }
  });
  $("#driver-rows").addEventListener("change", event => {
    if (!event.target.matches(".driver-select")) return;
    if (event.target.checked) selectedDriverIds.add(event.target.dataset.id);
    else selectedDriverIds.delete(event.target.dataset.id);
    updateBulkControls("drivers", $$(".driver-select", $("#driver-rows")).map(item => item.dataset.id));
  });
  $("#select-all-trucks").addEventListener("change", event => {
    selectVisibleRecords("trucks", $$(".truck-select", $("#truck-rows")).map(item => item.dataset.id), event.target.checked);
  });
  $("#select-all-drivers").addEventListener("change", event => {
    selectVisibleRecords("drivers", $$(".driver-select", $("#driver-rows")).map(item => item.dataset.id), event.target.checked);
  });
  $("#delete-selected-trucks").addEventListener("click", deleteSelectedTrucks);
  $("#delete-selected-drivers").addEventListener("click", deleteSelectedDrivers);
  $("#clear-selected-trucks").addEventListener("click", () => clearSelection("trucks"));
  $("#clear-selected-drivers").addEventListener("click", () => clearSelection("drivers"));
  $("#admin-setup-form").addEventListener("submit", setupFirstAdmin);
  $("#login-form").addEventListener("submit", login);
  $("#admin-logout").addEventListener("click", logout);
  $("#driver-logout").addEventListener("click", logout);
  $("#driver-expense-form").addEventListener("submit", handleTripExpenseSubmit);
  $("#expense-edit-form")?.addEventListener("submit", handleTripExpenseEditSubmit);
  $("#expense-edit-cancel")?.addEventListener("click", cancelTripExpenseEdit);
  $("#account-role").addEventListener("change", updateAccountRoleFields);
  $("#account-form").addEventListener("submit", handleAccountSubmit);
  $("#cancel-account-edit").addEventListener("click", cancelAccountEdit);
  ["filter-from", "filter-to", "filter-clearance-from", "filter-clearance-to", "filter-port", "filter-customer", "filter-return"].forEach(id => {
    $(`#${id}`).addEventListener("input", renderReports);
    $(`#${id}`).addEventListener("change", renderReports);
  });
  $("#clear-filters").addEventListener("click", clearReportFilters);
  $("#export-excel").addEventListener("click", exportExcel);

  // Domestic Trips listeners
  $("#toggle-domestic-form")?.addEventListener("click", () => {
    if (editingDomesticTripId) {
      cancelDomesticTripEdit();
      return;
    }
    $("#domestic-form-wrap")?.classList.toggle("hidden");
    populateDomesticOptions();
  });
  $("#cancel-domestic-button")?.addEventListener("click", cancelDomesticTripEdit);
  $("#domestic-trip-form")?.addEventListener("submit", handleDomesticTripSubmit);
  $("#download-domestic-trip-template")?.addEventListener("click", () => downloadImportTemplate("domestic-trips"));
  $("#import-domestic-trips-button")?.addEventListener("click", importDomesticTrips);
  $("#domestic-filter")?.addEventListener("input", event => renderDomesticTrips(event.target.value));
  $("#domestic-driver")?.addEventListener("change", () => syncDomesticTruckDriver("driver"));
  $("#domestic-truck")?.addEventListener("change", () => syncDomesticTruckDriver("truck"));

  $("#toggle-company-form")?.addEventListener("click", () => {
    resetCompanyForm();
    $("#company-form-wrap")?.classList.remove("hidden");
  });
  $("#cancel-company-edit")?.addEventListener("click", resetCompanyForm);
  $("#company-form")?.addEventListener("submit", handleCompanySubmit);
  $("#company-search")?.addEventListener("input", event => renderCompanies(event.target.value));
  $("#print-detailed-statement")?.addEventListener("click", () => {
    document.body.classList.add("printing-statement");
    window.print();
    setTimeout(() => document.body.classList.remove("printing-statement"), 100);
  });
  window.addEventListener("afterprint", () => {
    document.body.classList.remove("printing-statement");
    document.body.classList.remove("printing-invoice");
  });

  // Tariff auto-lookup on Port issue form
  $("#issue-customer")?.addEventListener("input", autoLookupIssueTariff);
  $("#issue-destination")?.addEventListener("input", autoLookupIssueTariff);

  // Tariffs listeners
  $("#toggle-tariff-form")?.addEventListener("click", () => {
    if (editingTariffId) cancelTariffEdit();
    else $("#tariff-form-wrap")?.classList.toggle("hidden");
  });
  $("#cancel-tariff-button")?.addEventListener("click", cancelTariffEdit);
  $("#tariff-form")?.addEventListener("submit", handleTariffSubmit);
  $("#tariff-search")?.addEventListener("input", event => renderTariffs(event.target.value));

  // Invoices listeners
  $("#toggle-invoice-wizard")?.addEventListener("click", () => openInvoiceWizard("trips"));
  $("#toggle-manual-invoice")?.addEventListener("click", () => openInvoiceWizard("manual"));
  $("#close-invoice-wizard")?.addEventListener("click", () => {
    $("#invoice-wizard-wrap")?.classList.add("hidden");
  });
  $("#download-manual-invoice-template")?.addEventListener("click", () => downloadImportTemplate("manual-invoice"));
  $("#manual-invoice-file")?.addEventListener("change", previewManualInvoiceFile);
  $("#invoice-wizard-customer")?.addEventListener("change", event => {
    renderUnbilledTripsForCustomer(event.target.value);
    calculateInvoiceWizardTotals();
  });
  $("#invoice-wizard-tax-rate")?.addEventListener("input", calculateInvoiceWizardTotals);
  $("#invoice-select-all-trips")?.addEventListener("click", () => {
    const checks = $$(".trip-invoice-check", $("#invoice-unbilled-rows"));
    const allChecked = checks.length > 0 && checks.every(c => c.checked);
    checks.forEach(c => c.checked = !allChecked);
    calculateInvoiceWizardTotals();
  });
  $("#invoice-master-checkbox")?.addEventListener("change", event => {
    $$(".trip-invoice-check", $("#invoice-unbilled-rows")).forEach(c => c.checked = event.target.checked);
    calculateInvoiceWizardTotals();
  });
  $("#invoice-unbilled-rows")?.addEventListener("change", event => {
    if (event.target.matches(".trip-invoice-check")) {
      calculateInvoiceWizardTotals();
    }
  });
  $("#invoice-unbilled-rows")?.addEventListener("input", event => {
    if (event.target.matches(".empty-return-invoice-amount")) {
      calculateInvoiceWizardTotals();
    }
  });
  $("#invoice-select-all-empty-returns")?.addEventListener("click", () => {
    const checks = $$(".standalone-empty-return-check", $("#invoice-empty-return-rows"));
    const allChecked = checks.length > 0 && checks.every(checkbox => checkbox.checked);
    checks.forEach(checkbox => checkbox.checked = !allChecked);
    const master = $("#invoice-master-empty-return-checkbox");
    if (master) {
      master.checked = !allChecked;
      master.indeterminate = false;
    }
    calculateInvoiceWizardTotals();
  });
  $("#invoice-master-empty-return-checkbox")?.addEventListener("change", event => {
    $$(".standalone-empty-return-check", $("#invoice-empty-return-rows"))
      .forEach(checkbox => checkbox.checked = event.target.checked);
    event.target.indeterminate = false;
    calculateInvoiceWizardTotals();
  });
  $("#invoice-empty-return-rows")?.addEventListener("change", event => {
    if (!event.target.matches(".standalone-empty-return-check")) return;
    const checks = $$(".standalone-empty-return-check", $("#invoice-empty-return-rows"));
    const selectedCount = checks.filter(checkbox => checkbox.checked).length;
    const master = $("#invoice-master-empty-return-checkbox");
    if (master) {
      master.checked = checks.length > 0 && selectedCount === checks.length;
      master.indeterminate = selectedCount > 0 && selectedCount < checks.length;
    }
    calculateInvoiceWizardTotals();
  });
  $("#generate-invoice-button")?.addEventListener("click", handleGenerateSelectedInvoice);
  $("#invoice-search")?.addEventListener("input", event => renderInvoices(event.target.value));

  // Invoice Modal actions
  $("#print-invoice-btn")?.addEventListener("click", () => {
    const modalArea = $("#printable-invoice-area");
    const printCopy = $("#printable-invoice-print-copy");
    if (printCopy && modalArea) printCopy.innerHTML = modalArea.innerHTML;
    const printInvoice = () => {
      if (printCopy) paginateInvoiceForPrinting(printCopy);
      document.body.classList.add("printing-invoice");
      window.requestAnimationFrame(() => window.print());
    };
    if (currentPrintableInvoiceId) {
      apiRequest(`/api/invoices/${encodeURIComponent(currentPrintableInvoiceId)}/qr`)
        .then(qr => {
          const qrHtml = `<img class="inv-qr-image" src="${escapeHtml(qr.dataUrl)}" alt="QR invoice code">`;
          [modalArea, printCopy].filter(Boolean).forEach(area => {
            area.querySelectorAll(".inv-qr-placeholder").forEach(placeholder => {
              const template = document.createElement("template");
              template.innerHTML = qrHtml;
              placeholder.replaceWith(template.content.firstElementChild);
            });
          });
          printInvoice();
        })
        .catch(error => {
          showToast(`تعذر تحميل رمز QR للفاتورة: ${error.message}`, true);
          printInvoice();
        });
    } else {
      printInvoice();
    }
  });
  $("#close-invoice-modal-btn")?.addEventListener("click", () => $("#invoice-modal")?.classList.add("hidden"));
  $("#invoice-modal-backdrop")?.addEventListener("click", () => $("#invoice-modal")?.classList.add("hidden"));

  setAccountFormMode(false);
  updateAccountRoleFields();
  renderAccounts();
  restoreSessionOrShowLogin();
}

init();
localizeDocument();
new MutationObserver(() => localizeDocument()).observe(document.body, {
  childList: true,
  characterData: true,
  subtree: true
});
window.setInterval(() => {
  if (currentAccount?.role === "ADMIN" && !document.hidden && $("#view-tracking").classList.contains("active")) {
    refreshTracking();
  }
}, 30000);
