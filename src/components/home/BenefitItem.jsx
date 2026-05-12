// src/components/home/BenefitItem.jsx
import React from "react";

const BenefitItem = ({ icon: Icon, title }) => {
  const renderIcon = () => {
    if (!Icon) return null;

    if (React.isValidElement(Icon)) {
      return React.cloneElement(Icon, {
        size: 42,
        strokeWidth: 1.6,
        className: "h-11 w-11",
      });
    }

    return <Icon size={42} strokeWidth={1.6} className="h-11 w-11" />;
  };

  return (
    <div className="group flex flex-col items-center text-center">
      <div className="flex h-[92px] w-[92px] items-center justify-center rounded-full border border-dashed border-[#e1497b] text-[#e1497b] transition duration-300 group-hover:bg-[#e1497b] group-hover:text-white">
        {renderIcon()}
      </div>

      <h3 className="mt-5 text-base font-semibold leading-snug text-white">
        {title}
      </h3>
    </div>
  );
};

export default BenefitItem;
