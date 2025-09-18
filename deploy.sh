#!/bin/bash

# Script de deploy para AWS
set -e

STACK_NAME="jogo-damas-stack"
REGION="us-east-1"

echo "🚀 Iniciando deploy do Jogo de Damas na AWS..."

# Verificar se AWS CLI está configurado
if ! aws sts get-caller-identity > /dev/null 2>&1; then
    echo "❌ AWS CLI não configurado. Execute: aws configure"
    exit 1
fi

# Deploy do CloudFormation
echo "📦 Criando stack CloudFormation..."
aws cloudformation deploy \
    --template-file cloudformation.yaml \
    --stack-name $STACK_NAME \
    --region $REGION \
    --no-fail-on-empty-changeset

# Obter nome do bucket
BUCKET_NAME=$(aws cloudformation describe-stacks \
    --stack-name $STACK_NAME \
    --region $REGION \
    --query 'Stacks[0].Outputs[?OutputKey==`BucketName`].OutputValue' \
    --output text)

echo "📁 Bucket criado: $BUCKET_NAME"

# Upload dos arquivos
echo "⬆️ Fazendo upload dos arquivos..."
aws s3 sync . s3://$BUCKET_NAME \
    --exclude "*.sh" \
    --exclude "*.py" \
    --exclude "*.md" \
    --exclude "*.yaml" \
    --exclude "*.json" \
    --exclude "tests/*" \
    --exclude "assets/*" \
    --exclude ".amazonq/*" \
    --exclude "node_modules/*" \
    --exclude ".git/*"

# Obter URLs
WEBSITE_URL=$(aws cloudformation describe-stacks \
    --stack-name $STACK_NAME \
    --region $REGION \
    --query 'Stacks[0].Outputs[?OutputKey==`WebsiteURL`].OutputValue' \
    --output text)

CLOUDFRONT_URL=$(aws cloudformation describe-stacks \
    --stack-name $STACK_NAME \
    --region $REGION \
    --query 'Stacks[0].Outputs[?OutputKey==`CloudFrontURL`].OutputValue' \
    --output text)

echo "✅ Deploy concluído!"
echo "🌐 URL S3: $WEBSITE_URL"
echo "🚀 URL CloudFront: $CLOUDFRONT_URL"
echo ""
echo "💡 Use a URL do CloudFront para melhor performance global"