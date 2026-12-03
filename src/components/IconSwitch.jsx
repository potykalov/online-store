/* IconSwitch (компонент без состояния): 
отвечает за работу значков-переключателя. 
Он не имеет своего состояния и получает все необходимые данные 
(название значков и обработчик клика) от родителя */

export default function IconSwitch({ icon, onSwitch }) {
  return (
    <button className="burger" type="button" onClick={onSwitch}>
      <span className="material-icons md-dark">{icon}</span>
    </button>
  );
}
