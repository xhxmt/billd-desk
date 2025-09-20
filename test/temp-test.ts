import { ipcRenderer } from '../src/utils';

function testSetWindowPosition() {
  return new Promise((resolve) => {
    let responseCount = 0;
    ipcRenderer.on('response_setWindowPosition', () => {
      responseCount++;
    });

    ipcRenderer.send('setWindowPosition', {
      windowId: 1,
      x: 100,
      y: 100,
    });

    setTimeout(() => {
      resolve(responseCount);
    }, 1000);
  });
}

testSetWindowPosition().then((responseCount) => {
  console.log(`Received ${responseCount} responses.`);
  if (responseCount === 1) {
    console.log('Test passed!');
  } else {
    console.error('Test failed!');
  }
});
