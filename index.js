import 'dotenv/config';
import express from 'express';
import renderApi from '@api/render-api';

const app = express();

renderApi.auth(process.env.RENDER_API_KEY);

app.get('/services', async (req, res) => {
  try {
    const { data } = await renderApi.listServices({ includePreviews: 'true', limit: '20' });
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get services' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));