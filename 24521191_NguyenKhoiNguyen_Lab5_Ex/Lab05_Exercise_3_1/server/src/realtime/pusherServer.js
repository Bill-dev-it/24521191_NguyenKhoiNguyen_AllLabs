import Pusher from "pusher";

export function createPusherPublisher() {
  const { PUSHER_APP_ID, PUSHER_KEY, PUSHER_SECRET, PUSHER_CLUSTER } = process.env;
  if (![PUSHER_APP_ID, PUSHER_KEY, PUSHER_SECRET, PUSHER_CLUSTER].every(Boolean)) return null;
  const pusher = new Pusher({ appId: PUSHER_APP_ID, key: PUSHER_KEY,
    secret: PUSHER_SECRET, cluster: PUSHER_CLUSTER, useTLS: true });
  return (channel, event, payload) => pusher.trigger(channel, event, payload);
}
