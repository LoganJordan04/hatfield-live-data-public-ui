import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

type ReturnToDataButtonProps = {
  dataPagePath: string;
};

export default function ReturnToDataButton({ dataPagePath }: ReturnToDataButtonProps) {
  return (
    <Link to={dataPagePath} className="ui-button ui-button-secondary">
      <ArrowLeft aria-hidden="true" className="text-body" size={20} />
      <span className="whitespace-nowrap">Return to data</span>
    </Link>
  );
}
