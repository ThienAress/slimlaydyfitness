import React from 'react';

const ServiceCard = ({ image, title, icon: Icon }) => {
  return (
    <div className="group relative h-[450px] w-full overflow-hidden rounded-3xl bg-surface cursor-pointer card-hover border border-white/5 [transform:translateZ(0)]">
      {/* Background Image */}
      <img
        src={image}
        alt={title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-80"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020407] via-[#020407]/40 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Content */}
      <div className="absolute bottom-6 left-6 right-6 flex flex-col items-start gap-4 transition-transform duration-300 group-hover:translate-y-[-5px]">
        {/* Icon */}
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-dashed border-primary text-primary bg-background-deep/40 backdrop-blur-sm transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
          {Icon && <Icon size={24} strokeWidth={2} />}
        </div>
        
        {/* Title */}
        <h3 className="font-display text-2xl font-semibold text-white">
          {title}
        </h3>
      </div>
    </div>
  );
};

export default ServiceCard;
