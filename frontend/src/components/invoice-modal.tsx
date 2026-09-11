import React from "react";
import logoBadge from "@/assets/milky-man-badge.png";

interface InvoiceModalProps {
  order: any;
  company?: any;
  onClose: () => void;
}


export function InvoiceModal({ order, company, onClose }: InvoiceModalProps) {
  if (!order) return null;

  // Retrieve general settings for GST, bank info, terms, address if present
  const savedSettingsRaw = localStorage.getItem("mm_settings");
  const settings = savedSettingsRaw ? JSON.parse(savedSettingsRaw) : {};

  const gstRate = settings.gstRate ? parseFloat(settings.gstRate) : 5;
  
  // Calculate itemized breakdown
  const items = order.items || [];
  
  // Calculate items sum
  const itemsSubtotal = items.reduce((acc: number, item: any) => acc + (item.price * item.qty), 0);
  
  // Calculate tax amount (if included in total or calculated)
  const taxAmount = Math.round(itemsSubtotal * (gstRate / 100));
  const deliveryCharge = order.amount > itemsSubtotal + taxAmount ? (order.amount - (itemsSubtotal + taxAmount)) : 0;
  
  const grandTotal = order.amount || (itemsSubtotal + taxAmount + deliveryCharge);
  const totalQty = items.reduce((acc: number, item: any) => acc + item.qty, 0);

  const handlePrint = () => {
    window.print();
  };

  const isPaid = order.payment === "paid";

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `*TAX INVOICE - MILKY MAN*\n` +
      `Invoice No: ${order?.number}\n` +
      `Customer: ${company?.name || order?.companyName}\n` +
      `Date: ${order?.orderedAt || new Date().toISOString().split("T")[0]}\n` +
      `Total Amount: ₹${grandTotal.toLocaleString()}\n` +
      `Payment Status: ${isPaid ? "PAID" : "UNPAID"}\n\n` +
      `Thank you for doing business with Milky Man!`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-2 sm:p-4 backdrop-blur-sm overflow-y-auto print:p-0 print:bg-white print:static print:block">
      {/* Modal Card container with max-height fit */}
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-white text-black shadow-2xl overflow-hidden my-auto print:shadow-none print:m-0 print:w-full print:max-w-none print:max-h-none">
        
        {/* Action Header - Hidden when printing */}
        <div className="flex flex-wrap items-center justify-between bg-slate-900 px-4 py-2.5 text-white shrink-0 print:hidden gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-xs sm:text-sm tracking-wide">Tax Invoice Preview</span>
            <span className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-semibold ${isPaid ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-slate-950'}`}>
              {isPaid ? "PAID" : "UNPAID"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* WhatsApp Share Button */}
            <button
              onClick={handleWhatsAppShare}
              className="flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1 text-xs font-bold text-white transition hover:bg-emerald-600"
              title="Share invoice summary on WhatsApp"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 1.977 14.07 1.947 12.009 1.947c-5.437 0-9.863 4.373-9.866 9.801 0 1.708.47 3.376 1.359 4.847l-.992 3.627 3.738-.971zm11.387-5.24c-.27-.135-1.602-.79-1.85-.88-.25-.09-.43-.135-.61.135-.18.27-.7 1-.857 1.17-.157.18-.315.2-.585.065-.27-.136-1.14-.42-2.172-1.342-.803-.715-1.343-1.6-1.5-1.87-.157-.27-.017-.417.118-.552.12-.123.27-.315.405-.47.135-.158.18-.27.27-.45.09-.18.044-.338-.022-.472-.068-.135-.61-1.472-.837-2.013-.22-.53-.443-.457-.61-.466-.156-.008-.336-.01-.516-.01s-.472.067-.72.336c-.246.27-.942.922-.942 2.251 0 1.33.967 2.614 1.101 2.8 1.34 1.77 3.1 2.7 4.75 3.32.9.34 1.7.3 2.33.2.7-.1 2.15-.88 2.45-1.73.3-.85.3-1.58.2-1.73-.1-.15-.3-.24-.57-.375z"/>
              </svg>
              WhatsApp
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1 text-xs font-bold text-white transition hover:bg-emerald-600"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download / Print PDF
            </button>
            <button
              onClick={onClose}
              className="rounded-lg bg-slate-800 p-1 text-slate-300 transition hover:bg-slate-700 hover:text-white"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

        </div>

        {/* INVOICE CONTENT - Designed to match Tax Invoice style */}
        <div className="p-4 sm:p-6 font-sans leading-snug text-slate-900 bg-white relative overflow-y-auto flex-1">

          
          {/* Top Curved Branding & Logo Header */}
          <div className="relative mb-6 flex flex-col sm:flex-row justify-between items-start border-b pb-6">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-full bg-emerald-600 p-0.5 flex items-center justify-center shadow-md overflow-hidden shrink-0">
                <img src={logoBadge} alt="Milky Man Logo" className="h-full w-full object-cover rounded-full bg-white" />
              </div>
              <div>

                <h1 className="text-2xl font-black tracking-tight text-emerald-600 uppercase">
                  {settings.storeName || "MILKY MAN AGENCIES"}
                </h1>
                <p className="text-xs text-slate-600 font-medium">STREET: 157, MANGULA VINAYAGAR STREET</p>
                <p className="text-xs text-slate-600 font-medium">VILLAGE: KILAMBI, DISTRICT: KANCHEEPURAM, TAMIL NADU</p>
                <p className="text-xs text-slate-600 font-medium">PIN CODE: 631 551</p>
              </div>
            </div>

            <div className="mt-4 sm:mt-0 text-left sm:text-right">
              <h2 className="text-2xl font-extrabold text-emerald-600 tracking-wider uppercase mb-1">
                TAX INVOICE
              </h2>
              <div className="text-xs space-y-1 font-semibold text-slate-800">
                <p><span className="text-slate-500">C.NAME :</span> {company?.owner || order?.companyName || "CUSTOMER"}</p>
                <p><span className="text-slate-500">DATE :</span> {order?.orderedAt || new Date().toISOString().split("T")[0]}</p>
                <p><span className="text-slate-500">INVOICE NO :</span> {order?.number?.replace("MM-", "") || "01"}</p>
                <p><span className="text-slate-500">GST NO :</span> 33HBDPD8539N1ZB</p>
              </div>
            </div>
          </div>

          {/* Customer Bill To Section */}
          <div className="mb-6 bg-slate-50 p-4 rounded-xl border border-slate-200 flex justify-between items-center">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">BILL TO:</span>
              <h3 className="font-extrabold text-base text-slate-900">{company?.name || order?.companyName}</h3>
              <p className="text-xs font-medium text-slate-600">{company?.location || "Kancheepuram, Tamil Nadu"}</p>
              <p className="text-xs font-medium text-slate-600">Email: {company?.email || "customer@milkyman.in"}</p>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">PAYMENT STATUS:</span>
              <span className={`inline-block px-3 py-1 rounded-md font-black text-sm uppercase tracking-wider ${isPaid ? 'bg-emerald-100 text-emerald-700 border border-emerald-300' : 'bg-amber-100 text-amber-700 border border-amber-300'}`}>
                {isPaid ? "PAID" : "UNPAID"}
              </span>
            </div>
          </div>

          {/* Itemized Table */}
          <div className="mb-6 overflow-hidden rounded-lg border-2 border-slate-900">
            <table className="w-full text-left text-xs font-semibold">
              <thead className="bg-slate-100 border-b-2 border-slate-900 text-slate-900 font-extrabold uppercase">
                <tr>
                  <th className="py-2.5 px-3 border-r border-slate-900 text-center w-12">#</th>
                  <th className="py-2.5 px-4 border-r border-slate-900">DESCRIPTION</th>
                  <th className="py-2.5 px-3 border-r border-slate-900 text-center w-24">HSN CODE</th>
                  <th className="py-2.5 px-3 border-r border-slate-900 text-center w-20">QUANTITY</th>
                  <th className="py-2.5 px-3 border-r border-slate-900 text-right w-24">RATE</th>
                  <th className="py-2.5 px-3 border-r border-slate-900 text-right w-24">SGST/CGST</th>
                  <th className="py-2.5 px-4 text-right w-28">AMOUNT</th>
                </tr>
              </thead>
              <tbody className="divide-y border-slate-900 font-semibold">
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-4 text-center text-slate-400">No items available in order</td>
                  </tr>
                ) : (
                  items.map((item: any, idx: number) => {
                    const lineSubtotal = item.price * item.qty;
                    const lineTax = Math.round(lineSubtotal * (gstRate / 100));
                    return (
                      <tr key={idx} className="border-b border-slate-900">
                        <td className="py-2 px-3 border-r border-slate-900 text-center font-bold">{idx + 1}.</td>
                        <td className="py-2 px-4 border-r border-slate-900 font-extrabold uppercase">{item.productName}</td>
                        <td className="py-2 px-3 border-r border-slate-900 text-center">0401</td>
                        <td className="py-2 px-3 border-r border-slate-900 text-center font-bold">{item.qty}</td>
                        <td className="py-2 px-3 border-r border-slate-900 text-right">₹{item.price}</td>
                        <td className="py-2 px-3 border-r border-slate-900 text-right">₹{lineTax}</td>
                        <td className="py-2 px-4 text-right font-extrabold">₹{(lineSubtotal + lineTax).toLocaleString()}</td>
                      </tr>
                    );
                  })
                )}
                {/* Empty rows filler for paper look if less than 6 items */}
                {Array.from({ length: Math.max(0, 6 - items.length) }).map((_, idx) => (
                  <tr key={`empty-${idx}`} className="border-b border-slate-900 h-8">
                    <td className="border-r border-slate-900 text-center font-bold">{items.length + idx + 1}.</td>
                    <td className="border-r border-slate-900"></td>
                    <td className="border-r border-slate-900"></td>
                    <td className="border-r border-slate-900"></td>
                    <td className="border-r border-slate-900"></td>
                    <td className="border-r border-slate-900"></td>
                    <td></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* TOTAL ALL DETAILS Bar */}
          <div className="mb-6 grid grid-cols-12 border-2 border-slate-900 font-extrabold text-sm text-slate-900 bg-slate-100 rounded-lg overflow-hidden">
            <div className="col-span-5 p-3 uppercase border-r-2 border-slate-900 tracking-wider">TOTAL ALL DETAILS</div>
            <div className="col-span-2 p-3 text-center border-r-2 border-slate-900">{totalQty}</div>
            <div className="col-span-2 p-3 text-right border-r-2 border-slate-900">₹{taxAmount}</div>
            <div className="col-span-3 p-3 text-right text-emerald-700 font-black">₹{grandTotal.toLocaleString()}</div>
          </div>

          {/* Bank Details & Summary Box */}
          <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Green Bank Box */}
            <div className="rounded-2xl bg-emerald-600 p-5 text-white shadow-sm flex flex-col justify-between">
              <div className="space-y-1.5 text-xs font-bold">
                <p className="uppercase"><span className="opacity-80">BANK :</span> STATE BANK OF INDIA</p>
                <p className="uppercase"><span className="opacity-80">ACCOUNT NAME :</span> MILKY MAN</p>
                <p className="uppercase"><span className="opacity-80">ACCOUNT NUMBER :</span> 45112170948</p>
                <p className="uppercase"><span className="opacity-80">IFSC CODE :</span> SBIN0008137</p>
                <p className="uppercase"><span className="opacity-80">BRANCH :</span> MAMALLAN NAGAR</p>
                <p className="uppercase"><span className="opacity-80">UPI ID :</span> MILKYMAN2023@NAVIAXIS</p>
              </div>
            </div>

            {/* Right Summary Table */}
            <div className="rounded-2xl bg-emerald-600 p-5 text-white shadow-sm flex flex-col justify-between">
              <div className="space-y-2 text-xs font-extrabold">
                <div className="flex justify-between border-b border-emerald-500 pb-1">
                  <span>AMOUNT:</span>
                  <span>₹{itemsSubtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-b border-emerald-500 pb-1">
                  <span>ALL TAX (GST {gstRate}%):</span>
                  <span>₹{taxAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-b border-emerald-500 pb-1">
                  <span>DELIVERY / CHARGES:</span>
                  <span>₹{deliveryCharge.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-black pt-1">
                  <span>TOTAL AMOUNT:</span>
                  <span className="text-amber-200">₹{grandTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footer Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-200">
            <div>
              <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-900 mb-1">TERM AND CONDITIONS:</h4>
              <p className="text-xs font-semibold text-slate-700">PAYMENT FOR DAY TO DAY CLEAR FROM THE INVOICE DATE.</p>
              <p className="text-xs font-bold text-emerald-600 mt-1 flex items-center gap-1">
                HAPPY TO EATING THE ALL GOOD PRODUCTS 😊
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs font-bold space-y-1.5 text-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-500">PAYMENT INFORMATION:</span>
                <span className="uppercase text-emerald-700 font-extrabold">{order.payment}</span>
              </div>
              <div className="flex justify-between">
                <span>BILL AMOUNT:</span>
                <span>₹{grandTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>RECEIVED AMOUNT:</span>
                <span>₹{isPaid ? grandTotal.toLocaleString() : "0"}</span>
              </div>
              <div className="flex justify-between border-t border-slate-300 pt-1 text-sm font-extrabold">
                <span>CLOSING AMOUNT:</span>
                <span className={isPaid ? "text-emerald-600" : "text-amber-600"}>
                  ₹{isPaid ? "0" : grandTotal.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
