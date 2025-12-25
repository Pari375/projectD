export default function BottomNav({ setScreen, current }) {
  return (
    <div className="bottom-nav">
      <span
        className={current === "home" ? "nav-active" : ""}
        onClick={() => setScreen("home")}
      >
        Home
      </span>
      <span
        className={current === "leave" ? "nav-active" : ""}
        onClick={() => setScreen("leave")}
      >
        Leave
      </span>
      <span
        className={current === "letters" ? "nav-active" : ""}
        onClick={() => setScreen("letters")}
      >
        Letters
      </span>
      <span
        className={current === "breathe" ? "nav-active" : ""}
        onClick={() => setScreen("breathe")}
      >
        Breathe
      </span>
    </div>
  );
}
