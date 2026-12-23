import './css/index.css';
import { createWizard } from './js/wizard.js';

const wizardEl = document.getElementById('wizard-form')

const wizard = createWizard(wizardEl);
wizard.init();
