// StAuth10222: I Andrew Rerecich, 000845049 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.

import Image from "next/image";

export default function Details() {
  return (
    <div>
      <p>
        Your profile:
      </p>
      <Image src="/Me.jpg" width={500} height={666} alt="me" />
    </div>

  );
}
