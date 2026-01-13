export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { action, ...params } = req.body;

  switch (action) {
    case 'block_ip':
      return res.status(200).json({
        success: true,
        action: 'block_ip',
        ip: params.ip || '0.0.0.0',
        message: `IP ${params.ip || '0.0.0.0'} has been blocked`,
        blocked_at: new Date().toISOString(),
        expires_at: params.duration ? new Date(Date.now() + params.duration * 1000).toISOString() : null
      });

    case 'check_status':
      return res.status(200).json({
        success: true,
        action: 'check_status',
        ip: params.ip || '0.0.0.0',
        status: 'active',
        is_blocked: Math.random() > 0.5,
        threat_level: ['low', 'medium', 'high', 'critical'][Math.floor(Math.random() * 4)],
        last_seen: new Date().toISOString()
      });

    default:
      return res.status(400).json({
        error: 'Invalid action',
        valid_actions: ['block_ip', 'check_status']
      });
  }
}
