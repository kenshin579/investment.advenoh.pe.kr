.PHONY: generate-readme help

# README.md 파일 생성
generate-readme:
	@echo "Generating README.md..."
	@docker run --rm \
		-v $(PWD):/workspace \
		-e WORKSPACE_DIR=/workspace \
		-e CONTENT_DIR=contents \
		-e BLOG_URL=https://investment.advenoh.pe.kr \
		-e PROJECT_TITLE="Frank's Investment Insights Blog" \
		kenshin579/readme-generator:latest
	@echo "README.md generated successfully!"

# 도움말 표시
help:
	@echo "Available commands:"
	@echo "  make generate-readme  - Generate README.md using Docker"
	@echo "  make help            - Show this help message"
