const FeatureCard = ({ icon: Icon, title, desc }) => {
  return (
    <div className="border-yellow-500/10 p-7 sm:p-9 lg:border-r last:border-r-0">
      <Icon className="mb-5 text-yellow-400" size={42} strokeWidth={1.6} />

      <h3 className="mb-3 text-xl font-semibold text-white sm:text-2xl">
        {title}
      </h3>

      <p className="text-sm leading-7 text-gray-400 sm:text-base">{desc}</p>
    </div>
  );
};

export default FeatureCard;