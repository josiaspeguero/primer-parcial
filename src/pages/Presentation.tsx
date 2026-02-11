import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonImg,
  IonText
} from '@ionic/react';
// josias peguero - 2024 0165
const Presentation: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Presentation</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonCard>
            <IonImg
            src="https://media.licdn.com/dms/image/v2/D4D03AQEMzZERTjT5BQ/profile-displayphoto-scale_400_400/B4DZpGcVs6H4Ag-/0/1762118426313?e=1772064000&v=beta&t=g52QmhRPeBw9ZV67MINzvlEYzyeyebphz10rD34Feu4"
            alt="Foto de perfil"
            style={{ width: "300px", height: "300px" }}
          />
          <IonCardHeader>
            <IonCardTitle>
              <IonText>First Name and Last Name: Josias Peguero</IonText>
            </IonCardTitle>

            <IonCardSubtitle>
              <IonText>Student ID: 2024 0165</IonText>
            </IonCardSubtitle>
          </IonCardHeader>

          <IonCardContent>
            <IonText>
              This is the presentation view 
            </IonText>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Presentation;
