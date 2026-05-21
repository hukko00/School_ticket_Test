"use client"

import { db } from "../src/lib/firebase"
import { collection, addDoc ,getDocs, query, where} from "firebase/firestore"

export default function Home() {

  async function addTicket() {
   let count = await getTicketCount()
    count++
    await addDoc(collection(db, "tickets"), {
      number: count,
      finish: false,
      createdAt: new Date()
    })

    console.log("保存成功")
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">

      <h1 className="text-5xl font-bold">
        整理券システム
      </h1>

      <p className="text-2xl">
        現在の待機人数:14
      </p>

      <button
        onClick={addTicket}
        className="rounded-xl bg-black px-6 py-3 text-white"
      >
        整理券を取る
      </button>

    </main>
  )
  async function getTicketCount() {

  const snapshot = await getDocs(
    collection(db, "tickets")
  )

  console.log(snapshot.size)
  return snapshot.size
}
}