// StAuth10222: I Andrew Rerecich, 000845049 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.

import Link from 'next/link';

export default function Components({ id, text, datetime, author }) {

    return (
        <div>
            <p>{author} said at {datetime}:</p>
            <p>{text}</p>
            <Link href={`/feed/${id}`}>Item</Link>
        </div>
    )
}  