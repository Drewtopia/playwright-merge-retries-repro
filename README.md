# merge-reports keeps the largest conditional-retries count in `TestCase.retries`

```sh
npm install
npm run repro
```

The live run prints `test.retries=0` for the assertion failure. The merged report prints `test.retries=2` for it.
