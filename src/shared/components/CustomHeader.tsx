import "../../index.css";

interface CustomHeaderProp {
  title: string;
  description: string;
}

{
  /* Header */
}
export const CustomHeader = ({ title, description }: CustomHeaderProp) => {
  return (
    <div className="content-center">
      <h1 style={{ color: "#F54927" }}>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
};
