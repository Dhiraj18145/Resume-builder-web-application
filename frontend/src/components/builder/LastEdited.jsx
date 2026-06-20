import { formatLastEdited } from "../../utils/dateTime";

function LastEdited({ lastEdited }) {
  return <p className="last-edited">Last Edited: {formatLastEdited(lastEdited)}</p>;
}

export default LastEdited;