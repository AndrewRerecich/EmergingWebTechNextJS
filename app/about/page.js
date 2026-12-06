// StAuth10222: I Andrew Rerecich, 000845049 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.

import Image from "next/image";

export default function About() {
  return (
    <div>
      <p>My name is Andrew Rerecich.</p>
      <p>I'm a student at Mohawk College.</p>

      <p>This is me:</p>
      <Image src="/Me.jpg" width={500} height={666} alt="me" />
    </div>
  );
}
