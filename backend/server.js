const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bfhlRouter = require('./routes/bfhl');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/bfhl', bfhlRouter);

app.get('/', (req, res) => {
  res.send({ message: 'BFHL backend is running' });
});

const PORT = process.env.PORT || 5000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

module.exports = app;
