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
  IonText
} from '@ionic/react';

const Analysis: React.FC = () => {
  const [a, setA] = useState<string>('');
  const [b, setB] = useState<string>('');
  const [c, setC] = useState<string>('');

  const [max, setMax] = useState<number | null>(null);
  const [min, setMin] = useState<number | null>(null);
  const [average, setAverage] = useState<number | null>(null);

  const calculate = () => {
    const n1 = parseFloat(a);
    const n2 = parseFloat(b);
    const n3 = parseFloat(c);

    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
      setMax(null);
      setMin(null);
      setAverage(null);
      return;
    }

    let maximum = n1;
    if (n2 > maximum) {
      maximum = n2;
    }
    if (n3 > maximum) {
      maximum = n3;
    }

    let minimum = n1;
    if (n2 < minimum) {
      minimum = n2;
    }
    if (n3 < minimum) {
      minimum = n3;
    }

    const calculatedAverage = (n1 + n2 + n3) / 3;

    setMax(maximum);
    setMin(minimum);
    setAverage(calculatedAverage);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Three Numbers Analysis</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">Number 1</IonLabel>
          <IonInput
            type="number"
            value={a}
            onIonChange={(e) => setA(String(e.detail.value ?? ''))}
          />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Number 2</IonLabel>
          <IonInput
            type="number"
            value={b}
            onIonChange={(e) => setB(String(e.detail.value ?? ''))}
          />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Number 3</IonLabel>
          <IonInput
            type="number"
            value={c}
            onIonChange={(e) => setC(String(e.detail.value ?? ''))}
          />
        </IonItem>

        <IonButton expand="block" onClick={calculate}>
          Calculate
        </IonButton>

        <div style={{ marginTop: '16px' }}>
          {max !== null && min !== null && average !== null ? (
            <>
              <IonText>Maximum number: {max}</IonText><br />
              <IonText>Minimum number: {min}</IonText><br />
              <IonText>Average: {average}</IonText>
            </>
          ) : (
            <IonText>Please enter all three numbers to calculate.</IonText>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Analysis;
