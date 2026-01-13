# React Module Federation (webpack)

Simple example of using Module Federation with react typescript and webpack.

## Usage

1. Install packages and build `shared-package`

```sh
cd shared-package
npm install
npm run build
```

2. Then install packages and start `provider`

```sh
cd ../provider
npm install
npm start
```

3. Open new terminal and then go to `consumer`

```sh
# Wait for provider start
cd consumer
npm install
npm start
```

4. Go to `http://localhost:3000`
