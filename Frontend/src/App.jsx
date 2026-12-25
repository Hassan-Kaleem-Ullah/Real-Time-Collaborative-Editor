import { Editor } from "@monaco-editor/react";
import { MonacoBinding } from "y-monaco";
import { useMemo, useState, useEffect } from "react";
import * as Y from "yjs";
import { SocketIOProvider } from "y-socket.io";

const App = () => {
  const [showUsers, setShowUsers] = useState(false);

  const [username, setUsername] = useState(() => {
    return new URLSearchParams(window.location.search).get("username") || "";
  }); 

  const [editor, setEditor] = useState(null);
  const [users, setUsers] = useState([]);

  const yDoc = useMemo(() => new Y.Doc(), []);
  const yText = useMemo(() => yDoc.getText("monaco"), [yDoc]);

  useEffect(() => {
    if (!username || !editor) return;

    const provider = new SocketIOProvider("/", "monaco", yDoc, {
      autoConnect: true,
    });

    const updateUsers = () => {
      const states = Array.from(provider.awareness.getStates().values());

      setUsers(
        states.map((state) => state.user).filter((user) => user?.username),
      );
    };

    // Listen first, then set our own user.
    provider.awareness.on("change", updateUsers);

    provider.awareness.setLocalStateField("user", { username });

    // Get the initial awareness states too.
    updateUsers();

    const monacoBinding = new MonacoBinding(
      yText,
      editor.getModel(),
      new Set([editor]),
      provider.awareness,
    );

    return () => {
      provider.awareness.off("change", updateUsers);
      monacoBinding.destroy();
      provider.disconnect();
    };
  }, [username, editor, yDoc, yText]);

  const handleJoin = (e) => {
    e.preventDefault();

    const name = e.target.elements.username.value.trim();

    if (!name) return;

    setUsername(name);

    window.history.pushState({}, "", "?username=" + encodeURIComponent(name));
  };

  if (!username) {
    return (
      <main className="h-screen w-full bg-gray-950 flex gap-2 p-1 items-center justify-center">
        <form onSubmit={handleJoin} className="flex flex-col gap-4">
          <input
            className="p-2 rounded bg-gray-800 text-amber-50"
            type="text"
            placeholder="Enter Username"
            name="username"
            required
          />
          <button className="p-2 rounded bg-gray-400 text-amber-50">
            Join
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="relative h-screen w-full bg-gray-950 flex gap-2 p-1">
      {/* Mobile toggle button */}
      <button
        onClick={() => setShowUsers(!showUsers)}
        className="absolute top-3 right-3 z-10 md:hidden bg-gray-700 text-white p-3 rounded-lg"
      >
        {showUsers ? "✕" : "👥"}
      </button>

      {/* Users sidebar */}
      <aside
        className={`${showUsers ? "block" : "hidden"} md:block h-full w-full md:w-1/4 bg-amber-50 rounded`}
      >
        <h2 className="text-2xl font-bold p-4 border-b border-gray-300">
          Users
        </h2>

        <ul className="p-4">
          {users.map((user, index) => (
            <li key={index} className="p-2 bg-gray-500 text-white rounded mb-2">
              {user.username}
            </li>
          ))}
        </ul>
      </aside>

      {/* Editor */}
      <section
        className={`${showUsers ? "hidden" : "block"} md:block w-full md:w-3/4 h-full bg-neutral-800 rounded`}
      >
        <Editor
          height="100%"
          defaultLanguage="javascript"
          defaultValue="// some comment"
          theme="vs-dark"
          onMount={(editor) => setEditor(editor)}
        />
      </section>
    </main>
  );
};

export default App;

