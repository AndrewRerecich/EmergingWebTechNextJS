// StAuth10222: I Andrew Rerecich, 000845049 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.

import Image from "next/image";

export default function Settings() {
  return (
    <div>
      <p>
        If we could, we'd let you sign out here:
      </p>
      <p>
        <Image src="/signOutArrow.jpg" width={12} height={12} alt="arrow" /> Sign Out
      </p>
    </div>
  );
}
