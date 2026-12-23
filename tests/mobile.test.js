import test from 'node:test';
import assert from 'node:assert/strict';
import { createHost } from '../src/host.js';
import { Gr, setStudioUuid } from '../src/original/logic.js';

test('host requests and studio entries use the Lumiverse UUID service', async () => {
    let next = 0, reply;
    const uuid = { v4: () => 'test-' + ++next };
    const host = createHost({
        uuid,
        onBackendMessage(fn) { reply = fn; },
        sendToBackend(message) { reply({ requestId: message.requestId, ok: true }); },
    });
    try {
        setStudioUuid(uuid);
        assert.equal(Gr(), 'test-1');
        assert.equal((await host.rpc('bootstrap')).requestId, 'test-2:bootstrap');
    } finally {
        setStudioUuid(undefined);
        host.dispose();
    }
});
