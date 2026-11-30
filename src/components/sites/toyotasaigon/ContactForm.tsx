"use client";

import { useState } from "react";

export function ContactForm({title="Đăng ký nhận báo giá",description="Vui lòng điền thông tin để được tư vấn miễn phí."}:{title?:string;description?:string}) {
  const [sent,setSent]=useState(false);
  return <form id="lead-form" onSubmit={(event)=>{event.preventDefault();setSent(true);}} className="grid gap-3 rounded-xl bg-[#f4f4f7] p-6">
    <h2 className="text-xl font-bold">{title}</h2><p className="text-sm text-gray-600">{description}</p>
    <input required placeholder="Họ và tên" className="rounded border bg-white p-3"/><input required type="tel" placeholder="Số điện thoại" className="rounded border bg-white p-3"/><input type="email" placeholder="Email" className="rounded border bg-white p-3"/><textarea placeholder="Nội dung" rows={4} className="rounded border bg-white p-3"/>
    <button className="rounded bg-red-700 px-5 py-3 font-bold text-white">{sent?"ĐÃ GỬI":"GỬI LIÊN HỆ"}</button>{sent&&<p role="status" className="text-sm text-green-700">Cảm ơn bạn. Chúng tôi sẽ sớm liên hệ.</p>}
  </form>;
}
