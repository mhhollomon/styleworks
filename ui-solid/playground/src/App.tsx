import { Flex } from '../../src';
import './App.scss';

export default function App() {
  return (<>
      <Flex dir='row' justify='around'>
        <div>Hello</div>
        <div>Hello</div>
      </Flex>
      <hr />
      <Flex gap={2} dir='col-reverse'>
        <div>Gap = 2</div>
        <div>Hello</div>
      </Flex>
    </>);
}
