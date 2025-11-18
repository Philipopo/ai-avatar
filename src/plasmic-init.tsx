import { registerComponent } from '@plasmicapp/react-web/lib/host';
import { AvatarAssistant } from './components/AvatarAssistant';

registerComponent(AvatarAssistant, {
  name: 'AvatarAssistant',
  props: {
    faceImage: 'string',
  },
  importPath: './components/AvatarAssistant',
});