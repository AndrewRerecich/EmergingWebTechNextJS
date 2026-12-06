// StAuth10222: I Andrew Rerecich, 000845049 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.

import styles from "@/app/list.module.css";
import Components from "@/components/components.js";

export default function Posts() {
  const item_data = [
    { id: 1, text: "Great product", datetime: "September 14 2026 7:15am", author: "Joe" },
    { id: 2, text: "Bad product", datetime: "September 13 2026 9:33pm", author: "Nageeb" },
    { id: 3, text: "This is great", datetime: "September 13 2026 4:45pm", author: "Mary" },
    { id: 4, text: "I don't like it", datetime: "September 12 2026 5:23pm", author: "Jane" },
    { id: 5, text: "It could be better", datetime: "September 12 2026 3:56am", author: "Yi" },
    { id: 6, text: "It's the worst", datetime: "September 12 2026 6:24pm", author: "Arif" },
    { id: 7, text: "Best ever", datetime: "September 10 2026 1:17pm", author: "Sally" },
    { id: 8, text: "It's OK", datetime: "September 9 2026 10:42am", author: "Kamala" }
  ];
  return (
    <div>
      <ul className={styles.list}>
        {
          item_data.map((item) =>
            <li key={item.id}>
              <Components id={item.id} text={item.text} datetime={item.datetime} author={item.author} />
            </li>
          )
        }
      </ul>
    </div>
  );
}
