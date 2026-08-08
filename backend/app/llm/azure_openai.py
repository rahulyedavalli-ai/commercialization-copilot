from pydantic import BaseModel

from app.core.config import Settings
from app.llm.protocol import StructuredOutput


class AzureOpenAILLM:
    """Optional structured-output provider; demo mode does not invoke it."""

    def __init__(self, settings: Settings):
        if not all((settings.azure_openai_endpoint, settings.azure_openai_api_key, settings.azure_openai_deployment)):
            raise ValueError("Azure OpenAI configuration is incomplete")
        from openai import AsyncAzureOpenAI

        self._deployment = settings.azure_openai_deployment
        self._client = AsyncAzureOpenAI(
            azure_endpoint=settings.azure_openai_endpoint,
            api_key=settings.azure_openai_api_key,
            api_version=settings.azure_openai_api_version,
        )

    async def generate(
        self, *, output_schema: type[StructuredOutput], system_prompt: str, user_payload: str
    ) -> StructuredOutput:
        completion = await self._client.beta.chat.completions.parse(
            model=self._deployment,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_payload},
            ],
            response_format=output_schema,
        )
        parsed: BaseModel | None = completion.choices[0].message.parsed
        if parsed is None:
            raise RuntimeError("Azure OpenAI returned no structured output")
        return parsed  # type: ignore[return-value]
