import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { HeadCollector } from "./components/HeadContext";

export function render(url) {
  const head = { current: null };
  const html = renderToString(
    <HeadCollector.Provider value={head}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HeadCollector.Provider>,
  );
  return { html, head: head.current };
}
