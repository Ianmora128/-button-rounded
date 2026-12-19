import Button from './Button';

function App() {
  return (
    <div className="flex gap-4 p-8">
      <Button onClick={() => alert('Botón normal')}>
        Normal
      </Button>

      <Button rounded onClick={() => alert('Botón redondeado')}>
        Redondeado
      </Button>
    </div>
  );
}

export default App;
