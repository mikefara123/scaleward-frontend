import {
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Typography,
} from "@components/ui";
import { CircleX } from "lucide-react";

type Props = {
  file: File | null;
  onRemove: () => void;
};

const TicketDetailFilePreview = ({ file, onRemove }: Props) => {
  if (!file) return null;

  return (
    <div className="flex items-center justify-between bg-[#5566b6] text-white rounded-md p-1 flex-1 my-1">
      <Popover>
        <PopoverTrigger asChild>
          <div className="flex items-center gap-2">
            <img
              src={URL.createObjectURL(file)}
              alt={file.name}
              className="rounded-md size-8"
            />
            <Typography variant="label_s_bold">{file.name}</Typography>
          </div>
        </PopoverTrigger>
        <PopoverContent>
          <img
            src={URL.createObjectURL(file)}
            alt={file.name}
            className="rounded-md w-full h-40 object-cover"
          />
        </PopoverContent>
        <Button variant="ghost" size="icon" onClick={onRemove}>
          <CircleX />
        </Button>
      </Popover>
    </div>
  );
};

export default TicketDetailFilePreview;
