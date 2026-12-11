import { Editor } from "@monaco-editor/react";

const App = () => {

  return (

    <main className=" h-screen w-full bg-gray-950 flex gap-2 p-1">

      <aside className=" h-full w-1/4 bg-amber-50 rounded">

      </aside>
      <section className=" w-3/4 h-full bg-neutral-800 rounded">
      <Editor 
      height="100%"
      defaultLanguage="javascript"
      defaultValue="// some comment"
      theme="vs-dark"
      />

      </section>

    </main>
  )

}

export default App;