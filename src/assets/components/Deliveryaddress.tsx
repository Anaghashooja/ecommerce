 import { useState } from "react";
 import type { Address } from "./Navbar";
import ad from "../IMAGES/address.png";
import edit from"../IMAGES/edit.png";

 
 
 type SelectAddressProps = {
  onBack: () => void;
   addresses: Address[];
  onAddAddress: (address: Address) => void;
  setAddAddressOpen: (v: boolean) => void;
   addAddressOpen: boolean;

};


// pages/SelectDeliveryAddress.tsx
const SelectDeliveryAddress: React.FC<SelectAddressProps> = ({ onBack, addresses, onAddAddress }) =>{
  const [form, setForm] = useState({
  flat: "",
  floor: "",
  area: "",
  landmark: "",
  name: "",
  phone: "",
});

 const [showAddAddress, setShowAddAddress] = useState(false);
  return (<>
    <div className="absolute inset-0 bg-black/40 backdrop-blur-[20px] z-[80]">
        <div className="absolute right-0   top-[20px]
          md:top-[30px]
          lg:top-[30px]
          xl:top-[30px]
          h-full">
      <aside
        className="
          w-full
          h-full
          bg-white
         
          shadow-lg flex flex-col
           
            md:w-[420px]
            lg:w-[460px]
            xl:w-[490px]
            2xl:w-[520px]
            3xl:w-[560px]
             rounded-tl-[10px]
        "
      >
        {/* Header */}
         <div className="px-4 pt-4 pb-3 border-b shrink-0">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-medium"
        >
          ← Select Delivery Address
        </button>
      </div>
        {/* Content */}
        <div className="px-4 pt-4">
        <button 
                       onClick={() => setShowAddAddress(true)}
                className="w-full bg-[#0A8F08] text-white py-3 rounded-md flex items-center justify-start gap-3 px-4">
          <span className="text-lg">+</span>
          <span>Add New Address</span>
        </button>
      </div>

          <p className="mt-4 text-sm text-gray-500 font-poppins p-5">
            Your Saved Address
          </p>
        <div className="px-4 mt-4 space-y-3">
  {addresses.map((addr) => (
    <div
      key={addr.id}
      className="
        flex items-center
        bg-[#E9F7EC]
        border border-[#D6F0DC]
        rounded-[10px]
        px-4 py-3
        gap-3
      "
    >
      {/* LEFT ICON */}
      <img
  src={ad}
  alt="Address"
  className="w-[24px] h-[24px] shrink-0"
/>


      {/* CENTER TEXT */}
      <div className="flex-1">
        <p className="text-[13px] font-medium text-[#181725] leading-5">
          {addr.flat}, {addr.area}
        </p>
        <p className="text-[12px] text-[#7C7C7C] leading-4">
          {addr.name} • {addr.phone}
        </p>
      </div>

      {/* RIGHT EDIT BUTTON */}
      <button
        className="
          w-[37px] h-[37px]
          rounded-full
          bg-[#038910]
          flex items-center justify-center
          shrink-0
        "
      >
        <img
  src={edit}
  alt="Edit"
  className="w-[18px] h-[18px]"
/>

      </button>
    </div>
  ))}
</div>

      </aside>
    </div></div>
    
{showAddAddress && (
  <div className="fixed inset-0 z-[100] flex items-center justify-center font-poppins">
    {/* Backdrop */}
    <div
      className="absolute inset-0 bg-[#010101]/40 backdrop-blur-[20px]"
      onClick={() => setShowAddAddress(false)}
    />

    {/* Modal */}
    <div
      onClick={(e) => e.stopPropagation()}
      className="
        relative bg-white shadow-xl
        w-[638px] h-[611px]
        rounded-[10px]
        px-6 py-5
        flex flex-col
      "
    >
      {/* Title */}
      <h3 className="text-[16px] font-semibold text-[#181725] mb-3">
        Enter Your Address
      </h3>

      {/* Save address as */}
      <p className="text-[12px] text-[#7C7C7C] mb-3">
        Save address as
      </p>

      {/* Address fields */}
      <div className="flex flex-col gap-3">
        {/* Flat */}
        <input
          placeholder="Flat / House no / Building name"
          value={form.flat}
          onChange={(e) => setForm({ ...form, flat: e.target.value })}
          className="
            col-span-2
            h-[44px]
            border border-[#EDEDED]
            rounded-[8px]
            px-4 text-[12px]
            outline-none
            focus:border-[#0A8F08]
          "
        />

        {/* Floor */}
        <input
          placeholder="Floor (optional)"
          value={form.floor}
          onChange={(e) => setForm({ ...form, floor: e.target.value })}
          className="
            h-[44px]
            border border-[#EDEDED]
            rounded-[8px]
            px-4 text-[12px]
            outline-none
            focus:border-[#0A8F08]
          "
        />

        {/* Area */}
        <input
          placeholder="Area / Sector / Locality"
          value={form.area}
          onChange={(e) => setForm({ ...form, area: e.target.value })}
          className="
            h-[44px]
            border border-[#EDEDED]
            rounded-[8px]
            px-4 text-[12px]
            outline-none
            focus:border-[#0A8F08]
          "
        />

        {/* Landmark */}
        <input
          placeholder="Nearby landmark (optional)"
          value={form.landmark}
          onChange={(e) => setForm({ ...form, landmark: e.target.value })}
          className="
            col-span-2
            h-[44px]
            border border-[#EDEDED]
            rounded-[8px]
            px-4 text-[12px]
            outline-none
            focus:border-[#0A8F08]
          "
        />
      </div>

      {/* Helper text */}
      <p className="mt-4 mb-3 text-[12px] text-[#7C7C7C]">
        Enter your details for seamless delivery experience
      </p>

      {/* User details */}
      <div className="flex flex-col gap-3">
        <input
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="
            h-[44px]
            border border-[#EDEDED]
            rounded-[8px]
            px-4 text-[12px]
            outline-none
            focus:border-[#0A8F08]
          "
        />
        <input
          placeholder="Your Phone Number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="
            h-[44px]
            border border-[#EDEDED]
            rounded-[8px]
            px-4 text-[12px]
            outline-none
            focus:border-[#0A8F08]
          "
        />
      </div>

      {/* CTA */}
      <button
        onClick={() => {
          onAddAddress({
            id: crypto.randomUUID(),
            ...form,
          });
          setShowAddAddress(false);
        }}
        className="
          mt-15
          h-[48px]
          w-full
          bg-[#0A8F08]
          text-white
          rounded-[8px]
          text-[14px]
          font-medium
          flex items-center justify-center gap-2
        "
      >
        Proceed →
      </button>
    </div>
  </div>
  
)}

      
    </>
  );
};

export default SelectDeliveryAddress;
