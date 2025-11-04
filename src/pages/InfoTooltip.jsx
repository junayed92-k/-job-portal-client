import { Tooltip } from 'react-tooltip';
import { Info } from 'lucide-react';
import 'react-tooltip/dist/react-tooltip.css';

const InfoTooltip = () => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-lg font-semibold">Profile Info</span>
      <Info
        size={20}
        className="text-blue-500 cursor-pointer"
        data-tooltip-id="info-tip"
        data-tooltip-content="This section contains your personal details."
      />
      <Tooltip id="info-tip" place="right" variant="info" />
    </div>
  );
};

export default InfoTooltip;
