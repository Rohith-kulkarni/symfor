import "./index.css";
const CategoryCard = (props) => {
  const { categoryDetails } = props;
  const { displayText, image } = categoryDetails;
  return (
    <div className="flex flex-col category-card p-4">
      <img src={image} alt="" className="min-w-85 max-w-85" />
      <p className="text-slate-200 text-center text-2xl">{displayText}</p>
    </div>
  );
};

export default CategoryCard;
