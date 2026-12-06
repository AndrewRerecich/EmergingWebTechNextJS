// StAuth10222: I Andrew Rerecich, 000845049 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.

export default async function Item({ params }) {
  const param = await params
  return <div>The id of the item is {await param.itemid}</div>
}