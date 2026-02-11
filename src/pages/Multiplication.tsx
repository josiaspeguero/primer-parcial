import { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonList,
  IonText
} from '@ionic/react';

const Multiplication: React.FC = () => {
  const [numberInput, setNumberInput] = useState<string>('');
  const [results, setResults] = useState<string[]>([]);

  const handleGenerate = () => {
    const parsed = parseFloat(numberInput);

    if (isNaN(parsed)) {
      setResults(['Please enter a valid number']);
      return;
    }

    const newResults: string[] = [];
    for (let i = 1; i <= 14; i++) {
      const product = parsed * i;
      const text = `${parsed} x ${i} = ${product}`;
      newResults.push(text);
    }

    setResults(newResults);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Multiplication Table</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">Number</IonLabel>
          <IonInput
            type="number"
            value={numberInput}
            onIonChange={(e) => setNumberInput(String(e.detail.value ?? ''))}
            placeholder="Enter a number"
          />
        </IonItem>

        <IonButton expand="block" onClick={handleGenerate}>
          Generate Table
        </IonButton>

        <IonList>
          {results.map((r, idx) => (
            <IonItem key={idx}>
              <IonText>{r}</IonText>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Multiplication;
