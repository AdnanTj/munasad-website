import { getNavGroups } from "./nav-data";
import { HeaderBar } from "./HeaderBar";

/** Server wrapper: builds nav data once and hands only what's needed to the client header. */
export function Header() {
  return <HeaderBar groups={getNavGroups()} />;
}
