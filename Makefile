.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara578 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara578 demo
grafico:
	./bin/ara578 grafico > assets/grafico.svg
serve:
	./bin/ara578 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara578 grafico > /tmp/ara578-grafico-check.svg
	diff assets/grafico.svg /tmp/ara578-grafico-check.svg
	./bin/ara578 demo > /dev/null
	./bin/ara578 analisar exemplo/campanhas.json > /dev/null
clean:
	rm -rf node_modules dist
