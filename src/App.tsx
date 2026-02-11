import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact, IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import Presentation from './pages/Presentation';
import Multiplication from './pages/Multiplication';
import Analysis from './pages/Analysis';
import { personCircleOutline, calculatorOutline, analyticsOutline } from 'ionicons/icons';

import '@ionic/react/css/core.css';

import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

import '@ionic/react/css/palettes/dark.system.css';

import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route exact path="/presentacion">
            <Presentation />
          </Route>
          <Route exact path="/tabla">
            <Multiplication />
          </Route>
          <Route exact path="/analisis">
            <Analysis />
          </Route>
          <Route exact path="/">
            <Redirect to="/presentacion" />
          </Route>
        </IonRouterOutlet>
        <IonTabBar slot="bottom">
          <IonTabButton tab="presentacion" href="/presentacion">
            <IonIcon icon={personCircleOutline} />
            <IonLabel>Presentación</IonLabel>
          </IonTabButton>
          <IonTabButton tab="tabla" href="/tabla">
            <IonIcon icon={calculatorOutline} />
            <IonLabel>Tabla</IonLabel>
          </IonTabButton>
          <IonTabButton tab="analisis" href="/analisis">
            <IonIcon icon={analyticsOutline} />
            <IonLabel>Análisis</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
