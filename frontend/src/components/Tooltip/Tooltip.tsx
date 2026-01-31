import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
interface Props {
  children: React.ReactNode;
  content: string;
}
export function TooltipWrapper({ children, content }: Props) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="inline-block">{children}</div>
      </TooltipTrigger>
      <TooltipContent>
        <p>{content}</p>
      </TooltipContent>
    </Tooltip>
  );
}
export default TooltipWrapper;
